/* Shared icon paths resolved relative to assets/shared/ */
window.SHARED_ICON_FILES = {
  "microsoft": "icons/microsoft.svg",
  "linear": "icons/linear.svg",
  "vscode": "icons/vscode.png",
  "github": "icons/github.png",
  "copilot": "icons/copilot.svg",
  "branch": "icons/branch.svg",
  "pr": "icons/pr.svg",
  "actions": "icons/actions.svg",
  "shield": "icons/shield.svg",
  "check": "icons/check.svg",
  "azure_app": "icons/azure_app.svg",
  "foundry": "icons/foundry.svg",
  "foundry_agent": "icons/foundry_agent.svg",
  "foundry_models": "icons/foundry_models.svg",
  "azure_openai": "icons/azure_openai.svg",
  "azure_monitor": "icons/azure_monitor.svg",
  "app_insights": "icons/app_insights.svg",
  "key_vault": "icons/key_vault.svg",
  "cpu": "icons/cpu.svg"
};
window.resolveSharedIcons = function(sharedBase) {
  const base = sharedBase.endsWith('/') ? sharedBase : sharedBase + '/';
  const out = {};
  for (const [k, rel] of Object.entries(window.SHARED_ICON_FILES)) {
    out[k] = base + rel;
  }
  return out;
};
