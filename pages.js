import * as vorxel from "./vorxel/vorxel.js";

import { App } from "https://resolvedui.nether.click/components/js/App.js"
import { Heading } from "https://resolvedui.nether.click/components/js/Heading.js";
import { Cards } from "https://resolvedui.nether.click/components/js/Cards.js";
import { Tabs } from "https://resolvedui.nether.click/components/js/Tabs.js";
import { Header } from "https://resolvedui.nether.click/components/js/Header.js";
import { Main } from "https://resolvedui.nether.click/components/js/Main.js";
import { Footer } from "https://resolvedui.nether.click/components/js/Footer.js";
import { CopyBox } from "https://resolvedui.nether.click/components/js/CopyBox.js";

const app = new App({
    lang: "en",
    theme: "dark",
    font: "jetbrains-mono"
})

vorxel.setFavicon({ url: "img/icons/favicon.svg" });

new Header({ logo: "img/icons/favicon.svg" });

new Main();

new Footer({
    screens: [
        { image: "img/icons/favicon.svg", onclick: () => showHome() },
        { image: "img/links-icons/functions.svg", onclick: () => showFunctions() },
    ]
});

const pages = await fetch("json/pages.json").then(r => r.json());

import { setAppDrawerContent } from "https://nether.click/js/import-app-drawer.js"
setAppDrawerContent();

async function showHome() {
    vorxel.scrollUp()
    vorxel.setTitle({ title: "Vorxel.js" })
    vorxel.setHTML({ selector: "main", content: "" })

    new Heading({
        parent: "main",
        level: 1,
        content: "Vorxel.js"
    });

    new Cards({
        parent: "main",
        id: "links",
        cards: [
            {
                heading: "Functions",
                image: "img/links-icons/functions.svg",
                onclick: () => { showFunctions() }
            }
        ]
    })
}

async function showFunctions() {
    vorxel.scrollUp();
    vorxel.setTitle({ title: "Functions - vorxel.js" });
    vorxel.setHTML({ selector: "main", content: "" });

    const functions = await fetch("vorxel/modules.json").then(r => r.json());

    new Heading({
        level: 1,
        parent: "main",
        content: "Functions"
    })

    new Tabs({
        parent: "main",
        tabs: await Promise.all(functions.map(async func => {
            const readme = await fetch(`vorxel/readme/${func.toLowerCase()}.md`).then(r => r.text());

            return {
                title: func,
                innerHTML: app.parseMarkdown(readme)
            };
        }))
    })
}

showHome()
