{ pkgs, perSystem, ... }:
perSystem.devshell.mkShell {
  packages = with pkgs; [
    nodejs_24
    pnpm_11
  ];
}
