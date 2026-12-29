import type { PendingQueueDeliveryBlockedReason } from '@/api/session/pendingQueueV2Transport';

type Release = 'runtime_disposed_before_delivery' | 'delivery_outcome_uncertain';

/** One instance per materialization. A retry under the same ID gets a different handle. */
export class PendingInputCustody {
  private owner?: PendingInputOwner;
  private binding?: PendingInputOwner;
  private written = false;
  private result?: PendingQueueDeliveryBlockedReason | 'accepted';

  constructor(
    readonly localId: string,
    private readonly release: (reason: Release) => void,
    private readonly onSubmission?: () => void,
    readonly attemptId?: number,
  ) {}

  get canonical(): boolean { return !!this.onSubmission; }
  get held(): boolean { return !!this.owner || !!this.binding; }
  get submitted(): boolean { return this.written; }
  get outcome() { return this.result; }

  /** A permission binding can end while the consumer still owns its queue. */
  bindUntilTransfer(binding: PendingInputOwner): void {
    if (this.result || this.binding === binding) return;
    this.binding?.remove(this);
    this.binding = binding;
    binding.add(this);
  }

  transfer(owner: PendingInputOwner): void {
    if (this.result || this.owner === owner) return;
    this.owner?.remove(this);
    this.binding?.remove(this);
    this.binding = undefined;
    this.owner = owner;
    owner.add(this);
  }

  markSubmitted(): void {
    if (this.result || this.written) return;
    this.written = true;
    this.onSubmission?.();
  }

  settle(result: PendingQueueDeliveryBlockedReason | 'accepted'): void {
    this.result ??= result;
    this.owner?.remove(this);
    this.binding?.remove(this);
    this.binding = undefined;
    this.owner = undefined;
  }

  dispose(): void {
    if (this.result) return;
    const reason = this.written ? 'delivery_outcome_uncertain' : 'runtime_disposed_before_delivery';
    this.settle(reason);
    this.release(reason);
  }
}

/** A loop iteration, streaming launch or parked queue owns all its outstanding inputs. */
export class PendingInputOwner {
  private readonly claims = new Map<string, PendingInputCustody>();
  private closed = false;

  add(claim: PendingInputCustody): void {
    if (this.closed) claim.dispose();
    else this.claims.set(claim.localId, claim);
  }

  remove(claim: PendingInputCustody): void {
    if (this.claims.get(claim.localId) === claim) this.claims.delete(claim.localId);
  }

  has(id: string): boolean { return this.claims.has(id); }

  finishLocal(id: string): void {
    const claim = this.claims.get(id);
    if (claim && !claim.canonical) claim.settle('manual_user_handled');
  }

  submitted(ids: readonly string[] | null | undefined): void {
    for (const id of ids ?? []) this.claims.get(id)?.markSubmitted();
  }

  transfer(ids: readonly string[] | null | undefined, next: PendingInputOwner): void {
    for (const id of ids ?? []) this.claims.get(id)?.transfer(next);
  }

  [Symbol.dispose](): void {
    this.closed = true;
    for (const claim of this.claims.values()) claim.dispose();
  }
}
