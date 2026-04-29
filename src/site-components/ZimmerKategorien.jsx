"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Grid from "./webflow_modules/Layout/components/Grid";
import Heading from "./webflow_modules/Basic/components/Heading";
import Image from "./webflow_modules/Basic/components/Image";
import Link from "./webflow_modules/Basic/components/Link";
import Paragraph from "./webflow_modules/Basic/components/Paragraph";
import { applyPredicate } from "./webflow_modules/Conditions/helpers/applyPredicate";
import { textEquals } from "./webflow_modules/ListOfElements/helpers/textEquals";

export function ZimmerKategorien({}) {
  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Grid className="layout235_list" tag="div">
        {!applyPredicate("Home")(
          textEquals({
            text: "Die Hüttentürme",
            caseSensitive: false,
          })
        ) ? (
          <Block className="layout235_item" tag="div">
            <Block className="layout235_item_content-wrapper" tag="div">
              <Block className="margin-bottom margin-medium" tag="div">
                <Link
                  block="inline"
                  button={false}
                  className="layout178_image-wrapper"
                  options={{
                    href: "https://tannerhof-6aada6.webflow.io/zimmer/die-huttenturme",
                  }}
                >
                  <Image
                    alt=""
                    className="layout235_image"
                    height="auto"
                    loading="lazy"
                    src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69f1cfa6823fd023823dd846_gemuetliches-zimmer-mit-bergblick-turm-huettenturm-huetten.jpg"
                    width="auto"
                  />
                </Link>
              </Block>
              <Block className="margin-bottom margin-small" tag="div">
                <Heading className="heading-style-h2" tag="h3">
                  {"Die Hüttentürme"}
                </Heading>
              </Block>
              <Block className="margin-bottom margin-xsmall" tag="div">
                <Block className="text-style-tagline" tag="div">
                  {"26 - 28 qm | Kingsize-Bett | 1 - 2 Personen"}
                </Block>
                <Paragraph>{"Drüberstehen mit Weitblick"}</Paragraph>
              </Block>
            </Block>
            <Block className="margin-top margin-medium" tag="div">
              <Block className="button-group" tag="div">
                <Link
                  block=""
                  button={true}
                  className="button"
                  id="w-node-_640ccaa0-bd59-ef8b-7205-74bc632ff9d4-632ff9c4"
                  options={{
                    href: "#",
                  }}
                >
                  {"Jetzt Reservieren"}
                </Link>
                <Link
                  block=""
                  button={true}
                  className="button is-secondary"
                  id="w-node-_640ccaa0-bd59-ef8b-7205-74bc632ff9d6-632ff9c4"
                  options={{
                    href: "https://tannerhof-6aada6.webflow.io/zimmer/die-huttenturme",
                  }}
                >
                  {"Mehr Erfahren"}
                </Link>
              </Block>
            </Block>
          </Block>
        ) : null}
        {!applyPredicate("Home")(
          textEquals({
            text: "Lufthütten",
            caseSensitive: false,
          })
        ) ? (
          <Block
            className="layout235_item"
            id="w-node-_640ccaa0-bd59-ef8b-7205-74bc632ff9d8-632ff9c4"
            tag="div"
          >
            <Block className="layout235_item_content-wrapper" tag="div">
              <Block className="margin-bottom margin-medium" tag="div">
                <Link
                  block="inline"
                  button={false}
                  className="layout178_image-wrapper"
                  options={{
                    href: "https://tannerhof-6aada6.webflow.io/zimmer/lufthuetten",
                  }}
                >
                  <Image
                    alt=""
                    className="layout235_image"
                    height="auto"
                    loading="lazy"
                    src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69f206d62945770dfd7e5300_tannerhof-bayrischzell-lufthuetten-zimmer-bettnische-bauernstuhl.jpg"
                    width="auto"
                  />
                </Link>
              </Block>
              <Block className="margin-bottom margin-small" tag="div">
                <Heading className="heading-style-h2" tag="h3">
                  {"Die Lufthütten"}
                </Heading>
              </Block>
              <Block className="margin-bottom margin-xsmall" tag="div">
                <Block className="text-style-tagline" tag="div">
                  {"16 - 20 qm | Alkovenbett / Queensize-Bett | 1 - 2 Personen"}
                </Block>
                <Paragraph>{"Perfekt für MEINEN Rückzug allein"}</Paragraph>
              </Block>
            </Block>
            <Block className="margin-top margin-medium" tag="div">
              <Block className="button-group" tag="div">
                <Link
                  block=""
                  button={true}
                  className="button"
                  id="w-node-_640ccaa0-bd59-ef8b-7205-74bc632ff9e7-632ff9c4"
                  options={{
                    href: "#",
                  }}
                >
                  {"Jetzt Reservieren"}
                </Link>
                <Link
                  block=""
                  button={true}
                  className="button is-secondary"
                  id="w-node-_640ccaa0-bd59-ef8b-7205-74bc632ff9e9-632ff9c4"
                  options={{
                    href: "https://tannerhof-6aada6.webflow.io/zimmer/lufthuetten",
                  }}
                >
                  {"Mehr Erfahren"}
                </Link>
              </Block>
            </Block>
          </Block>
        ) : null}
        {!applyPredicate("Home")(
          textEquals({
            text: "Berge Seen Zimmer",
            caseSensitive: false,
          })
        ) ? (
          <Block
            className="layout235_item"
            id="w-node-_640ccaa0-bd59-ef8b-7205-74bc632ff9eb-632ff9c4"
            tag="div"
          >
            <Block className="layout235_item_content-wrapper" tag="div">
              <Block className="margin-bottom margin-medium" tag="div">
                <Link
                  block="inline"
                  button={false}
                  className="layout178_image-wrapper"
                  options={{
                    href: "https://tannerhof-6aada6.webflow.io/zimmer/berge-seen-zimmer",
                  }}
                >
                  <Image
                    alt=""
                    className="layout235_image"
                    height="auto"
                    loading="lazy"
                    src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e6429eb7da6cf6c3454642_ROTWAN~1.jpg"
                    width="auto"
                  />
                </Link>
              </Block>
              <Block className="margin-bottom margin-small" tag="div">
                <Heading className="heading-style-h2" tag="h3">
                  {"Bäche, Berge & Seen Zimmer"}
                </Heading>
              </Block>
              <Block className="margin-bottom margin-xsmall" tag="div">
                <Block className="text-style-tagline" tag="div">
                  {"17 - 24 qm | Queensize-Bett | 1 - 2 Personen"}
                </Block>
                <Paragraph>{"Individuell und charmant"}</Paragraph>
              </Block>
            </Block>
            <Block className="margin-top margin-medium" tag="div">
              <Block className="button-group" tag="div">
                <Link
                  block=""
                  button={true}
                  className="button"
                  id="w-node-_640ccaa0-bd59-ef8b-7205-74bc632ff9fa-632ff9c4"
                  options={{
                    href: "#",
                  }}
                >
                  {"Jetzt Reservieren"}
                </Link>
                <Link
                  block=""
                  button={true}
                  className="button is-secondary"
                  id="w-node-_640ccaa0-bd59-ef8b-7205-74bc632ff9fc-632ff9c4"
                  options={{
                    href: "https://tannerhof-6aada6.webflow.io/zimmer/berge-seen-zimmer",
                  }}
                >
                  {"Mehr Erfahren"}
                </Link>
              </Block>
            </Block>
          </Block>
        ) : null}
        {!applyPredicate("Home")(
          textEquals({
            text: "Die Baumallee Zimmer",
            caseSensitive: false,
          })
        ) ? (
          <Block
            className="layout235_item"
            id="w-node-_640ccaa0-bd59-ef8b-7205-74bc632ff9fe-632ff9c4"
            tag="div"
          >
            <Block className="layout235_item_content-wrapper" tag="div">
              <Block className="margin-bottom margin-medium" tag="div">
                <Link
                  block="inline"
                  button={false}
                  className="layout178_image-wrapper"
                  options={{
                    href: "https://tannerhof-6aada6.webflow.io/zimmer/die-baumallee-zimmer",
                  }}
                >
                  <Image
                    alt=""
                    className="layout235_image"
                    height="auto"
                    loading="lazy"
                    src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69f2085ac8e5be80f14c01c6_tannerhof-bayrischzell-baumallee-zimmer-sessel-pouf-nachttisch.jpg"
                    width="auto"
                  />
                </Link>
              </Block>
              <Block className="margin-bottom margin-small" tag="div">
                <Heading className="heading-style-h2" tag="h3">
                  {"Die Baumallee-Zimmer"}
                </Heading>
              </Block>
              <Block className="margin-bottom margin-xsmall" tag="div">
                <Block className="text-style-tagline" tag="div">
                  {"22 - 27 qm | Queensize-Bett | 1 - 2 Personen"}
                </Block>
                <Paragraph>{"Retro, kurios, Freiraum"}</Paragraph>
              </Block>
            </Block>
            <Block className="margin-top margin-medium" tag="div">
              <Block className="button-group" tag="div">
                <Link
                  block=""
                  button={true}
                  className="button"
                  id="w-node-_640ccaa0-bd59-ef8b-7205-74bc632ffa0d-632ff9c4"
                  options={{
                    href: "#",
                  }}
                >
                  {"Jetzt Reservieren"}
                </Link>
                <Link
                  block=""
                  button={true}
                  className="button is-secondary"
                  id="w-node-_640ccaa0-bd59-ef8b-7205-74bc632ffa0f-632ff9c4"
                  options={{
                    href: "https://tannerhof-6aada6.webflow.io/zimmer/die-baumallee-zimmer",
                  }}
                >
                  {"Mehr Erfahren"}
                </Link>
              </Block>
            </Block>
          </Block>
        ) : null}
        {!applyPredicate("Home")(
          textEquals({
            text: "Die Almzimmer",
            caseSensitive: false,
          })
        ) ? (
          <Block
            className="layout235_item"
            id="w-node-_640ccaa0-bd59-ef8b-7205-74bc632ffa11-632ff9c4"
            tag="div"
          >
            <Block className="layout235_item_content-wrapper" tag="div">
              <Block className="margin-bottom margin-medium" tag="div">
                <Link
                  block="inline"
                  button={false}
                  className="layout178_image-wrapper"
                  options={{
                    href: "https://tannerhof-6aada6.webflow.io/zimmer/die-almzimmer",
                  }}
                >
                  <Image
                    alt=""
                    className="layout235_image"
                    height="auto"
                    loading="lazy"
                    src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69f2109e0b96e406a3d5b08e_tannerhof-bayrischzell-almzimmer-liegebalkon-frau-bergblick.jpg"
                    width="auto"
                  />
                </Link>
              </Block>
              <Block className="margin-bottom margin-small" tag="div">
                <Heading className="heading-style-h2" tag="h3">
                  {"Die Almzimmer"}
                </Heading>
              </Block>
              <Block className="margin-bottom margin-xsmall" tag="div">
                <Block className="text-style-tagline" tag="div">
                  {"18 - 33 qm | Kingsize-Bett | 1 - 2 Personen"}
                </Block>
                <Paragraph>{"Hell, luftig und rustikal"}</Paragraph>
              </Block>
            </Block>
            <Block className="margin-top margin-medium" tag="div">
              <Block className="button-group" tag="div">
                <Link
                  block=""
                  button={true}
                  className="button"
                  id="w-node-_640ccaa0-bd59-ef8b-7205-74bc632ffa20-632ff9c4"
                  options={{
                    href: "#",
                  }}
                >
                  {"Jetzt Reservieren"}
                </Link>
                <Link
                  block=""
                  button={true}
                  className="button is-secondary"
                  id="w-node-_640ccaa0-bd59-ef8b-7205-74bc632ffa22-632ff9c4"
                  options={{
                    href: "https://tannerhof-6aada6.webflow.io/zimmer/die-almzimmer",
                  }}
                >
                  {"Mehr Erfahren"}
                </Link>
              </Block>
            </Block>
          </Block>
        ) : null}
        {!applyPredicate("Home")(
          textEquals({
            text: "Die Kammerl",
            caseSensitive: false,
          })
        ) ? (
          <Block
            className="layout235_item"
            id="w-node-_640ccaa0-bd59-ef8b-7205-74bc632ffa24-632ff9c4"
            tag="div"
          >
            <Block className="layout235_item_content-wrapper" tag="div">
              <Block className="margin-bottom margin-medium" tag="div">
                <Link
                  block="inline"
                  button={false}
                  className="layout178_image-wrapper"
                  options={{
                    href: "https://tannerhof-6aada6.webflow.io/zimmer/die-kammerl",
                  }}
                >
                  <Image
                    alt=""
                    className="layout235_image"
                    height="auto"
                    loading="lazy"
                    src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69f20a186cf3fa155854acaa_tannerhof-bayrischzell-kammerl-liege-terasse-sonne.jpg"
                    width="auto"
                  />
                </Link>
              </Block>
              <Block className="margin-bottom margin-small" tag="div">
                <Heading className="heading-style-h2" tag="h3">
                  {"Die Kammerl"}
                </Heading>
              </Block>
              <Block className="margin-bottom margin-xsmall" tag="div">
                <Block className="text-style-tagline" tag="div">
                  {"ca. 11 qm | Bauernbett mit Fußteil | 1 Person"}
                </Block>
                <Paragraph>{"Alles da – nur Flick-Flack geht nicht"}</Paragraph>
              </Block>
            </Block>
            <Block className="margin-top margin-medium" tag="div">
              <Block className="button-group" tag="div">
                <Link
                  block=""
                  button={true}
                  className="button"
                  id="w-node-_640ccaa0-bd59-ef8b-7205-74bc632ffa33-632ff9c4"
                  options={{
                    href: "#",
                  }}
                >
                  {"Jetzt Reservieren"}
                </Link>
                <Link
                  block=""
                  button={true}
                  className="button is-secondary"
                  id="w-node-_640ccaa0-bd59-ef8b-7205-74bc632ffa35-632ff9c4"
                  options={{
                    href: "https://tannerhof-6aada6.webflow.io/zimmer/die-kammerl",
                  }}
                >
                  {"Mehr erfahren"}
                </Link>
              </Block>
            </Block>
          </Block>
        ) : null}
      </Grid>
    </div>
  );
}
