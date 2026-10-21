{ pkgs, ... }:
pkgs.stdenvNoCC.mkDerivation rec {
  pname = "buymeaspezi";
  version = "1.0.0";
  src = ../.;
  nativeBuildInputs = with pkgs; [
    nodejs_24
    pnpm
    pnpmConfigHook
  ];
  pnpmDeps = pkgs.fetchPnpmDeps {
    inherit src;
    inherit pname;
    pnpm = pkgs.pnpm;
    fetcherVersion = 4;
    hash = "sha256-Wk+rsg6VRWNETjCKfMgSXFXdpBiL8EM6QIIcRZo+lek=";
  };
  buildPhase = ''
    pnpm build
  '';
  installPhase = ''
    cp -r dist $out
    find "$out" -type f ! -name '*.etag' -print0 | while IFS= read -r -d "" file; do
      # yoinked from byte-sized-emi https://git.byte-sized.fyi/emilia/nix-config/src/branch/main/nix/packages/linktree/default.nix
      # compute md5 hash and write only the hash to a .etag file next to the original file
      md5sum "$file" | awk '{print $1}' > "$file.etag"
    done
  '';
}
