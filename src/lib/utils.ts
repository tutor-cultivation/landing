import { createCn } from "cn/config"

// Teach the merger our custom font-size tokens (globals.css @theme --text-*), so cn("text-stat text-accent")
// keeps both classes instead of treating text-stat as a colour and dropping it.
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display", "title", "lead", "hand", "hand-sm", "ui", "stat"] }],
    },
  },
})
