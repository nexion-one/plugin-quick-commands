// Quick Commands — Power-user keyboard shortcuts
// Primary capability: Keybindings

function activate() {
  nexion.commands.register("quickcommands.clear-terminal", function () {
    nexion.app.refresh("terminal");
  });

  nexion.commands.register("quickcommands.refresh-git", function () {
    nexion.app.refresh("git");
  });

    nexion.commands.register("quickcommands.refresh-finder", function () {
    nexion.app.refresh("finder");
  });
}

function deactivate() {}
