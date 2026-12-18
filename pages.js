import * as vorxel from "./vorxel/vorxel.js";

import * as App from "https://web-ui.nether.click/components/js/App.js"
import * as Heading from "https://web-ui.nether.click/components/js/Heading.js";
import * as Cards from "https://web-ui.nether.click/components/js/Cards.js";
import * as Tabs from "https://web-ui.nether.click/components/js/Tabs.js";
import * as Header from "https://web-ui.nether.click/components/js/Header.js";
import * as Main from "https://web-ui.nether.click/components/js/Main.js";
import * as Footer from "https://web-ui.nether.click/components/js/Footer.js";
import * as CopyBox from "https://web-ui.nether.click/components/js/CopyBox.js";

App.useStyles()
Heading.useStyles();
Cards.useStyles();
Tabs.useStyles();
Header.useStyles();
Main.useStyles();
Footer.useStyles();
CopyBox.useStyles();

CopyBox.setupMarkdown();

App.create({
    lang: "en",
    theme: "dark",
    font: "jetbrains-mono"
})

window.showHome = showHome
window.showFunctions = showFunctions
window.showAbout = showAbout

vorxel.setFavicon({ url: "img/icons/favicon.png" });

Header.create({ logo: "img/icons/favicon.png" });
Main.create();
Footer.create({
    screens: []
});

Footer.create({
    screens: [
        { image: "img/icons/favicon.png", onclick: () => showHome() },
        { image: "img/links-icons/functions.svg", onclick: () => showFunctions() },
        { image: "img/links-icons/about.svg", onclick: () => showAbout() }
    ]
});

const pages = await fetch("json/pages.json").then(r => r.json());

async function showHome() {
    vorxel.scrollUp()
    vorxel.setTitle({ title: "Vorxel.js" })
    vorxel.setHTML({ selector: "main", content: "" })

    Heading.create({
        parent: "main",
        level: 1,
        content: "Vorxel.js"
    });

    Cards.create({
        parent: "main",
        id: "links",
        cards: []
    })

    pages.forEach(element => {
        Cards.addCard({
            onclick: element.func,
            image: `img/links-icons/${element.techname}.svg`,
            heading: `${element.name}`,
            parent: "links"
        })
    });

}

async function showFunctions() {
    vorxel.scrollUp();
    vorxel.setTitle({ title: "Functions - vorxel.js" });
    vorxel.setHTML({ selector: "main", content: "" });

    const functions = await fetch("vorxel/modules.json").then(r => r.json());

    Heading.create({
        level: 1,
        parent: "main",
        content: "Functions"
    })

    Tabs.create({
        parent: "main",
        id: "functions",
        tabs: []
    })

    for (const func of functions) {
        const readme = await fetch(
            `vorxel/readme/${func.toLowerCase()}.md`
        ).then(r => r.text());

        Tabs.addTab({
            title: func,
            parent: "functions",
            innerHTML: App.parseMarkdown({ input: readme })
        });
    }
}

const readme = await fetch("readme.md").then(text => text.text());

async function showAbout() {
    vorxel.scrollUp();
    vorxel.setTitle({ title: "About - vorxel.js" });
    vorxel.setHTML({ selector: "main", content: vorxel.parseMarkdown({ input: readme }) })
}

showHome()
