# mcp-cognitive-assessment-prep

A zero-dependency Model Context Protocol (MCP) stdio server providing structured information, cognitive focus areas, and direct browser practice URLs for pre-employment game assessments (HireVue, Arctic Shores, Numbubbles).

Powered by [Game Assessment Practice](https://gameassessmentpractice.com).

## Tools

- `list_simulators` — List all 8 playable cognitive game simulators (filterable by `suite`).
- `get_game_scoring_guide` — Return cognitive focus and free practice link for a specific game (`numerosity`, `shapedance`, `digitspan`, `bart`, `flanker`, `gonogo`, `patterns`, `numbubbles`).

## Usage (Claude Desktop / Cursor / Windsurf)

```json
{
  "mcpServers": {
    "cognitive-assessment-prep": {
      "command": "npx",
      "args": ["-y", "github:ax3726/mcp-cognitive-assessment-prep"]
    }
  }
}
```
