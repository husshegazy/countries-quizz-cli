import { createSignal, Match, Show, Switch } from "solid-js";
import { render, useKeyboard, useRenderer } from "@opentui/solid";
import { countries } from "./countries";

// process.env.DEBUG = "true";

const InputTest = () => {
  const renderer = useRenderer();

  renderer.useConsole = true;
  renderer.console.show();

  const [selected, setSelected] = createSignal(-1);

  useKeyboard((key) => {
    if (key.name === "tab") {
      setS((s) => (s + 1) % 3);
    }
  });

  const handleSelect = (code: number | string) => {
    setSelected(code);
  };

  const selectedCountry = selected === -1 ? "menu" : countries.code;

  console.log("here", selectedCountry);
  return (
    <box border title="input">
      <Switch>
        <Match when={selected() !== -1}>
          <text>
            {countries.find((c) => c.code === selectedCountry)?.capital}
          </text>
        </Match>
        <Match when={selected() === -1}>
          <box style={{ height: 100, backgroundColor: "#001122", padding: 1 }}>
            <box alignItems="center"></box>
            <text
              style={{
                fg: "#AAAAAA",
                marginTop: 1,
                marginLeft: 1,
                marginRight: 1,
              }}
            >
              Use ↑↓ or j/k to navigate, Shift+↑↓ or Shift+j/k for fast scroll,
              Enter to run, Escape to return, for console, ctrl+c to quit{" "}
              {selected()}
            </text>
            <box
              title="countries"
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
                onSelect={(code) => {
                  console.log(code);
                  handleSelect(code);
                }}
                options={countries.map((ex, i) => ({
                  name: ex.name,
                  description: ex.description,
                  value: ex.code,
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
  );
};

render(InputTest);
