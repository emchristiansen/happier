import { afterEach, describe, expect, it } from 'vitest';

import {
  SESSION_TIMEOUT_FLOOR_MS,
  resolveSessionArchiveMetadataTimeoutMs,
  resolveSessionCriticalMetadataDrainTimeoutMs,
  resolveSessionControlSocketAckTimeoutMs,
  resolveSessionControlSocketConnectTimeoutMs,
  resolveSessionControlWaitIdleConfirmMs,
  resolveSessionControlStopPollIntervalMs,
  resolveSessionControlStopTimeoutMs,
} from './sessionTimeouts';

describe('sessionControlTimeouts', () => {
  const prevConnect = process.env.HAPPIER_SESSION_SOCKET_CONNECT_TIMEOUT_MS;
  const prevAck = process.env.HAPPIER_SESSION_SOCKET_ACK_TIMEOUT_MS;
  const prevWaitIdleConfirm = process.env.HAPPIER_SESSION_WAIT_IDLE_CONFIRM_MS;
  const prevStopTimeout = process.env.HAPPIER_SESSION_STOP_TIMEOUT_MS;
  const prevStopPollInterval = process.env.HAPPIER_SESSION_STOP_POLL_INTERVAL_MS;
  const prevArchive = process.env.HAPPIER_SESSION_ARCHIVE_METADATA_TIMEOUT_MS;
  const prevDrain = process.env.HAPPIER_SESSION_CRITICAL_METADATA_DRAIN_TIMEOUT_MS;

  afterEach(() => {
    if (prevConnect === undefined) delete process.env.HAPPIER_SESSION_SOCKET_CONNECT_TIMEOUT_MS;
    else process.env.HAPPIER_SESSION_SOCKET_CONNECT_TIMEOUT_MS = prevConnect;

    if (prevAck === undefined) delete process.env.HAPPIER_SESSION_SOCKET_ACK_TIMEOUT_MS;
    else process.env.HAPPIER_SESSION_SOCKET_ACK_TIMEOUT_MS = prevAck;

    if (prevWaitIdleConfirm === undefined) delete process.env.HAPPIER_SESSION_WAIT_IDLE_CONFIRM_MS;
    else process.env.HAPPIER_SESSION_WAIT_IDLE_CONFIRM_MS = prevWaitIdleConfirm;

    if (prevStopTimeout === undefined) delete process.env.HAPPIER_SESSION_STOP_TIMEOUT_MS;
    else process.env.HAPPIER_SESSION_STOP_TIMEOUT_MS = prevStopTimeout;

    if (prevStopPollInterval === undefined) delete process.env.HAPPIER_SESSION_STOP_POLL_INTERVAL_MS;
    else process.env.HAPPIER_SESSION_STOP_POLL_INTERVAL_MS = prevStopPollInterval;

    if (prevArchive === undefined) delete process.env.HAPPIER_SESSION_ARCHIVE_METADATA_TIMEOUT_MS;
    else process.env.HAPPIER_SESSION_ARCHIVE_METADATA_TIMEOUT_MS = prevArchive;

    if (prevDrain === undefined) delete process.env.HAPPIER_SESSION_CRITICAL_METADATA_DRAIN_TIMEOUT_MS;
    else process.env.HAPPIER_SESSION_CRITICAL_METADATA_DRAIN_TIMEOUT_MS = prevDrain;
  });

  it('sets the timeout floor at 60 s (Eric, 2026-12-09)', () => {
    expect(SESSION_TIMEOUT_FLOOR_MS).toBe(60_000);
  });

  it('defaults socket connect timeout to the 60 s floor', () => {
    delete process.env.HAPPIER_SESSION_SOCKET_CONNECT_TIMEOUT_MS;
    expect(resolveSessionControlSocketConnectTimeoutMs()).toBe(60_000);
  });

  it('defaults socket ack timeout to 90 s, above the floor', () => {
    delete process.env.HAPPIER_SESSION_SOCKET_ACK_TIMEOUT_MS;
    expect(resolveSessionControlSocketAckTimeoutMs()).toBe(90_000);
    expect(resolveSessionControlSocketAckTimeoutMs()).toBeGreaterThan(SESSION_TIMEOUT_FLOOR_MS);
  });

  it('defaults session stop timeout to the 60 s floor', () => {
    delete process.env.HAPPIER_SESSION_STOP_TIMEOUT_MS;
    expect(resolveSessionControlStopTimeoutMs()).toBe(60_000);
  });

  it('defaults archive metadata and critical metadata drain timeouts to the 60 s floor', () => {
    delete process.env.HAPPIER_SESSION_ARCHIVE_METADATA_TIMEOUT_MS;
    delete process.env.HAPPIER_SESSION_CRITICAL_METADATA_DRAIN_TIMEOUT_MS;
    expect(resolveSessionArchiveMetadataTimeoutMs()).toBe(60_000);
    expect(resolveSessionCriticalMetadataDrainTimeoutMs()).toBe(60_000);
  });

  it('lets the environment raise the ack timeout past 60 s, up to 600 s', () => {
    process.env.HAPPIER_SESSION_SOCKET_ACK_TIMEOUT_MS = '120000';
    expect(resolveSessionControlSocketAckTimeoutMs()).toBe(120_000);
    process.env.HAPPIER_SESSION_SOCKET_ACK_TIMEOUT_MS = '9000000';
    expect(resolveSessionControlSocketAckTimeoutMs()).toBe(600_000);
  });

  it('defaults session wait idle confirmation window to 250ms', () => {
    delete process.env.HAPPIER_SESSION_WAIT_IDLE_CONFIRM_MS;
    expect(resolveSessionControlWaitIdleConfirmMs()).toBe(250);
  });

  it('defaults session stop poll interval to 200ms', () => {
    delete process.env.HAPPIER_SESSION_STOP_POLL_INTERVAL_MS;
    expect(resolveSessionControlStopPollIntervalMs()).toBe(200);
  });

  it('reads connect timeout from env', () => {
    process.env.HAPPIER_SESSION_SOCKET_CONNECT_TIMEOUT_MS = '1234';
    expect(resolveSessionControlSocketConnectTimeoutMs()).toBe(1234);
  });

  it('reads ack timeout from env', () => {
    process.env.HAPPIER_SESSION_SOCKET_ACK_TIMEOUT_MS = '2345';
    expect(resolveSessionControlSocketAckTimeoutMs()).toBe(2345);
  });

  it('reads session wait idle confirmation window from env', () => {
    process.env.HAPPIER_SESSION_WAIT_IDLE_CONFIRM_MS = '345';
    expect(resolveSessionControlWaitIdleConfirmMs()).toBe(345);
  });

  it('reads session stop timeout from env', () => {
    process.env.HAPPIER_SESSION_STOP_TIMEOUT_MS = '3456';
    expect(resolveSessionControlStopTimeoutMs()).toBe(3456);
  });

  it('reads session stop poll interval from env', () => {
    process.env.HAPPIER_SESSION_STOP_POLL_INTERVAL_MS = '12';
    expect(resolveSessionControlStopPollIntervalMs()).toBe(12);
  });

  it('rejects invalid env values and falls back', () => {
    process.env.HAPPIER_SESSION_SOCKET_CONNECT_TIMEOUT_MS = '-1';
    process.env.HAPPIER_SESSION_SOCKET_ACK_TIMEOUT_MS = 'nope';
    process.env.HAPPIER_SESSION_WAIT_IDLE_CONFIRM_MS = '0';
    process.env.HAPPIER_SESSION_STOP_TIMEOUT_MS = '0';
    process.env.HAPPIER_SESSION_STOP_POLL_INTERVAL_MS = 'nan';
    expect(resolveSessionControlSocketConnectTimeoutMs()).toBe(60_000);
    expect(resolveSessionControlSocketAckTimeoutMs()).toBe(90_000);
    expect(resolveSessionControlWaitIdleConfirmMs()).toBe(250);
    expect(resolveSessionControlStopTimeoutMs()).toBe(60_000);
    expect(resolveSessionControlStopPollIntervalMs()).toBe(200);
  });
});
