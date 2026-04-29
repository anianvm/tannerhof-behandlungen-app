"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Heading from "./webflow_modules/Basic/components/Heading";
import HtmlEmbed from "./webflow_modules/Embed/components/HtmlEmbed";
import Link from "./webflow_modules/Basic/components/Link";

export function SectionSeasonswitcher({
  switchProp = false,
  title = "Sommer Aktivitäten",
}) {
  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Block className="section_seasonswitcher" tag="section">
        <Block className="padding-global" tag="div">
          <Block className="container-large" tag="div">
            <Block className="padding-section-medium" tag="div">
              <Block className="text-align-center" tag="div">
                <Block className="max-width-large align-center" tag="div">
                  <Block className="margin-bottom margin-small" tag="div">
                    <Heading tag="h1">{title}</Heading>
                  </Block>
                  <Block className="button-group is-center" tag="div">
                    <Block className="season-toggle" tag="div">
                      <Link
                        aria-label="Sommer anzeigen"
                        block="inline"
                        button={false}
                        className="season-toggle_item"
                        data-season="sommer"
                        options={{
                          href: "https://tannerhof-6aada6.webflow.io/sommer",
                        }}
                      >
                        <HtmlEmbed
                          className="icon-embed-custom"
                          content=""
                          value="%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%25%22%20height%3D%22100%25%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20aria-hidden%3D%22true%22%20preserveAspectRatio%3D%22xMidYMid%20meet%22%20role%3D%22img%22%3E%0A%20%20%3Ccircle%20cx%3D%2212%22%20cy%3D%2212%22%20r%3D%224%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M12%202v2M12%2020v2M4.93%204.93l1.41%201.41M17.66%2017.66l1.41%201.41M2%2012h2M20%2012h2M6.34%2017.66l-1.41%201.41M19.07%204.93l-1.41%201.41%22%2F%3E%0A%3C%2Fsvg%3E"
                        />
                      </Link>
                      <Block
                        aria-label="Saison wechseln"
                        className="season-toggle_track"
                        role="button"
                        tabIndex="0"
                        tag="div"
                      >
                        <Block className="season-toggle_indicator" tag="div" />
                      </Block>
                      <Link
                        aria-label="Winter anzeigen"
                        block="inline"
                        button={false}
                        className="season-toggle_item"
                        data-season="winter"
                        options={{
                          href: "https://tannerhof-6aada6.webflow.io/winter",
                        }}
                      >
                        <HtmlEmbed
                          className="icon-embed-custom"
                          content=""
                          value="%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%25%22%20height%3D%22100%25%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20aria-hidden%3D%22true%22%20preserveAspectRatio%3D%22xMidYMid%20meet%22%20role%3D%22img%22%3E%0A%20%20%3Cpath%20d%3D%22M2%2012h20M12%202v20M20%2016l-4-4%204-4M4%208l4%204-4%204M16%204l-4%204-4-4M8%2020l4-4%204%204%22%2F%3E%0A%3C%2Fsvg%3E"
                        />
                      </Link>
                    </Block>
                  </Block>
                </Block>
              </Block>
            </Block>
          </Block>
        </Block>
        {switchProp ? (
          <Block className="background-color-white" tag="div" />
        ) : null}
      </Block>
    </div>
  );
}
