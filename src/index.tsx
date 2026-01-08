import { createSignal, Match, Show, Switch } from "solid-js"
import { render, useKeyboard, useRenderer } from "@opentui/solid"

process.env.DEBUG = "true"

const EXAMPLES = [
  {
    name: "Diff Viewer Demo",
    description: "Unified and split diff view with syntax highlighting",
    scene: "diff-demo",
  },
  {
    name: "Line Numbers Demo",
    description: "Code with line numbers, diff highlights, and diagnostics",
    scene: "line-number-demo",
  },
  {
    name: "Code Syntax Highlighting Demo",
    description: "JavaScript syntax highlighting using TreeSitter with <code> component",
    scene: "code-demo",
  },
]

const InputTest = () => {
  const renderer = useRenderer()

  renderer.useConsole = true
  renderer.console.show()

  const [selected, setSelected] = createSignal(-1)

  useKeyboard((key) => {
    if (key.name === "tab") {
      setS((s) => (s + 1) % 3)
    }
  })

  const handleSelect = (idx: number) => {
    console.log("Selected:", EXAMPLES.at(idx)?.name)
    setSelected(idx)
  }

  const selectedScene = () => (selected() === -1 ? "menu" : EXAMPLES.at(selected())?.scene)

  return (
    <box border title="input">
      <Switch>
        <Match when={selectedScene() === "diff-demo"}>
          <text>
            diff
          </text>
        </Match>
        <Match when={selectedScene() === "line-number-demo"}>
          <text>
            line number
          </text>
        </Match>
        <Match when={selectedScene() === "code-demo"}>
          <text>
            code-demo
          </text>
        </Match>
        <Match when={selected() === -1}>
          <box style={{ height: 100, backgroundColor: "#001122", padding: 1 }}>
            <box alignItems="center">
            </box>
            <text style={{ fg: "#AAAAAA", marginTop: 1, marginLeft: 1, marginRight: 1 }}>
              Use ↑↓ or j/k to navigate, Shift+↑↓ or Shift+j/k for fast scroll, Enter to run, Escape to return, for
              console, ctrl+c to quit {selected()}
            </text>
            <box
              title="Examples"
              style={{
                border: true,
                flexGrow: 1,
                marginTop: 1,
                borderStyle: "single",
                titleAlignment: "center",
                focusedBorderColor: "#00AAFF",
              }}
            >
              <select
                focused
                onSelect={(index) => {
                  handleSelect(index)
                }}
                options={EXAMPLES.map((ex, i) => ({
                  name: ex.name,
                  description: ex.description,
                  value: i,
                }))}
                style={{
                  height: "100%",
                  backgroundColor: "transparent",
                  focusedBackgroundColor: "transparent",
                  selectedBackgroundColor: "#334455",
                  selectedTextColor: "#FFFF00",
                  descriptionColor: "#888888",
                }}
                showScrollIndicator
                wrapSelection
                fastScrollStep={5}
              />
            </box>
          </box>
        </Match>
      </Switch>
    </box>
  )
}

render(InputTest)