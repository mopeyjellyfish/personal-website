// The target and the live trace use the same eight discrete dial positions.
function waveform(frequency, amplitude) {
  let path = "M0 62";
  for (let x = 1; x <= 360; x++) {
    const y = 62 + 7 * amplitude * Math.sin((x * frequency * Math.PI) / 180);
    path += "L" + x + " " + y.toFixed(2);
  }
  return path;
}

export function setupReceiver(dialog, onDecode) {
  const controls = [...dialog.querySelectorAll("input")];
  const decode = dialog.querySelector(".decode");
  const target = [5, 3];
  dialog.querySelector(".target").setAttribute("d", waveform(...target));
  function tune() {
    const values = controls.map((input) => input.valueAsNumber);
    const hints = [];
    controls.forEach((control, i) => {
      const direction = Math.sign(target[i] - values[i]);
      control.nextElementSibling.value =
        values[i] + " " + ["↓", "✓", "↑"][direction + 1];
      if (direction)
        hints.push(
          (direction > 0 ? "Raise " : "Lower ") +
            (i ? "amplitude" : "frequency"),
        );
    });
    dialog.querySelector(".trace").setAttribute("d", waveform(...values));
    dialog.querySelector('[role="status"]').textContent =
      hints.join(" · ") || "Signal locked. Incoming from @mopeyjellyfish.";
    decode.disabled = !!hints.length;
  }
  dialog.oninput = tune;
  decode.onclick = () => {
    dialog.close();
    onDecode();
    decode.form.reset();
    tune();
  };
  tune();
}
