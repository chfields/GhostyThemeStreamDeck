// Shared by the settings screens. Stream Deck calls connectElgatoStreamDeckSocket when one opens.
// A page calls startSettings with a function that draws the current settings and detected lists.
function startSettings(render) {
  let socket;
  let uuid;
  let action;
  let settings = {};
  let detected = null;

  const send = message => socket.send(JSON.stringify(message));
  const draw = () => render(settings, detected);

  window.connectElgatoStreamDeckSocket = (port, inUuid, registerEvent, info, actionInfo) => {
    uuid = inUuid;
    const opened = JSON.parse(actionInfo);
    action = opened.action;
    settings = opened.payload.settings || {};
    socket = new WebSocket(`ws://127.0.0.1:${port}`);
    socket.onopen = () => {
      send({ event: registerEvent, uuid });
      // The plugin may have set up a new button since this page was given its settings
      send({ event: 'getSettings', context: uuid });
      send({ event: 'sendToPlugin', action, context: uuid, payload: { request: 'detect' } });
    };
    socket.onmessage = ({ data }) => {
      const message = JSON.parse(data);
      if (message.event === 'didReceiveSettings') settings = message.payload.settings || {};
      else if (message.event === 'sendToPropertyInspector') detected = message.payload;
      else return;
      draw();
    };
    draw();
  };

  return {
    save(changes) {
      settings = { ...settings, ...changes };
      send({ event: 'setSettings', context: uuid, payload: settings });
    },
  };
}

// Replace a list's choices. Each choice is [value, label].
function fillSelect(select, choices, selected) {
  select.replaceChildren(...choices.map(([value, label]) => new Option(label, value, false, value === selected)));
}

// Don't move the cursor while someone is typing in the field
function fillInput(input, value) {
  if (document.activeElement !== input) input.value = value || '';
}
