# The landing queue's environment pin for this fork (landing.toml, [environment]): run inside `nix shell` with the
# toolchain landing.toml names, it adds what the toolchain alone does not say and writes the environment as `env -0`.
#   Prisma: Prisma publishes no engines for NixOS (it asks for linux-nixos and gets 404), so its engines come from
#   nixpkgs' prisma-engines_6 on PATH, as Prisma's own variables name them (https://pris.ly/d/custom-engines).
#   PRISMA_ENGINES_CHECKSUM_IGNORE_MISSING: no checksum is published for engines Prisma did not build.
#   ONNXRUNTIME_NODE_INSTALL_CUDA=skip: as the repository's CI sets it; the CUDA download of onnxruntime-node answers 404.

def main [] {
  let engines = (which schema-engine | get 0.path | path dirname | path dirname)
  with-env {
    PRISMA_SCHEMA_ENGINE_BINARY: $"($engines)/bin/schema-engine"
    PRISMA_QUERY_ENGINE_BINARY: $"($engines)/bin/query-engine"
    PRISMA_QUERY_ENGINE_LIBRARY: $"($engines)/lib/libquery_engine.node"
    PRISMA_FMT_BINARY: $"($engines)/bin/prisma-fmt"
    PRISMA_ENGINES_CHECKSUM_IGNORE_MISSING: "1"
    ONNXRUNTIME_NODE_INSTALL_CUDA: "skip"
  } { ^env -0 }
}
