import { chromium } from "@playwright/test"
const base = "http://localhost:6139/iframe.html?viewMode=story&id="
const browser = await chromium.launch()
async function measure(opts, id, open) {
  const ctx = await browser.newContext(opts); const page = await ctx.newPage()
  await page.goto(base + id); await page.waitForTimeout(1200)
  if (open) { await page.getByRole("button", { name: "Open sidebar", exact: true }).tap(); await page.waitForTimeout(700) }
  const r = await page.evaluate((open) => {
    const root = open ? document.querySelector("[role=dialog] [data-slot=sidebar-header]") : document.querySelector("[data-slot=sidebar-header]")
    const panel = root.closest("[data-sidebar=sidebar]").getBoundingClientRect()
    const mark = root.querySelector("[data-sidebar=menu-button] span").getBoundingClientRect()
    const trig = root.querySelector("[data-slot=sidebar-trigger]").getBoundingClientRect()
    const btn = root.querySelector("[data-sidebar=menu-button]").getBoundingClientRect()
    return { panelL: panel.left, panelR: panel.right, markL: mark.left - panel.left, btnL: btn.left - panel.left, trigR: panel.right - trig.right, trigW: trig.width }
  }, open)
  console.log(id, JSON.stringify(opts.viewport), opts.hasTouch ? "touch" : "pointer", JSON.stringify(r))
  await ctx.close()
}
await measure({ viewport: { width: 1280, height: 800 } }, "components-navigation-sidebar--default")
await measure({ viewport: { width: 1280, height: 800 }, hasTouch: true, isMobile: true }, "components-navigation-sidebar--default")
await measure({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, "components-navigation-app-shell--phone", true)
await browser.close()
