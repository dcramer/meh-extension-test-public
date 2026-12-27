import { extension, ui } from "meh";

export default extension({
  panel: {
    render: async () => ui.text("Repo notes, public, version 2"),
  },
});
