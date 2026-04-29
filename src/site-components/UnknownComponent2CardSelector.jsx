"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Grid from "./webflow_modules/Layout/components/Grid";
import Heading from "./webflow_modules/Basic/components/Heading";
import Image from "./webflow_modules/Basic/components/Image";
import Link from "./webflow_modules/Basic/components/Link";
import Paragraph from "./webflow_modules/Basic/components/Paragraph";

export function UnknownComponent2CardSelector({
  image1 = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e5f641dc40b6b8696972f3_Placeholder%20Image%20-%20Landscape.svg",
  image2 = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e5f641dc40b6b8696972f3_Placeholder%20Image%20-%20Landscape.svg",

  link1 = {
    href: "#",
  },

  link2 = {
    href: "#",
  },

  switchProp = false,
  text1 = "…kurz mal weg. Oder länger. Abtauchen, genießen, entspannen. …oder geht es um mehr? Meine gesunde Tannerhof Auszeit mit Fasten, mental sortieren, Gesundheits- und Fitnesschecks.",
  text2 = "Urlaub, Auszeit oder Wellness Wochenende an einem besonderen Ort. Mit Slowfood Bio Kulinarik. Mit neuer alpiner Architektur. Mit Sauna, Außenpool, Bade-Harpfe und Spa-Behandlungen. Umgeben von schönstem Berg und Tal. Sommers wie Winters.",
  text3 = "Wellness & Spa entdecken",
  text4 = "Ich möchte mich um mich kümmern. Fitter werden, mein Immunsystem stärken, Stress besser handeln, klarer essen, oder einfach einmal gründlich loslassen. Unsere Gesundheitsprogramme sind begleitet von unserem Team aus Therapeuten und Ärzten.",
  text5 = "Gesundheit Entdecken",
  title1 = "Ich will…",
  title2 = (
    <>
      {"Entspannen & Genießen"}
      <br />
    </>
  ),
  title3 = "Heilfasten & Gesundheit",
}) {
  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Block className="section_layout361" tag="section">
        {switchProp ? (
          <Block className="background-color-white" tag="div" />
        ) : null}
        <Block className="padding-global" tag="div">
          <Block className="container-medium" tag="div">
            <Block className="padding-section-medium" tag="div">
              <Block className="layout361_component" tag="div">
                <Block className="margin-bottom margin-xxlarge" tag="div">
                  <Block className="text-align-center" tag="div">
                    <Block className="max-width-large align-center" tag="div">
                      <Block className="margin-bottom margin-small" tag="div">
                        <Heading className="heading-style-h1" tag="h2">
                          {title1}
                        </Heading>
                      </Block>
                      <Paragraph className="text-weight-medium">
                        {text1}
                      </Paragraph>
                    </Block>
                  </Block>
                </Block>
                <Grid className="layout361_grid-list" tag="div">
                  <Grid className="layout361_row" tag="div">
                    <Block className="layout361_card" tag="div">
                      <Link
                        block="inline"
                        button={false}
                        className="layout361_image-wrapper"
                        id="w-node-c011324b-1a84-a498-2e66-bff444b59d6c-44b59d5c"
                        options={link1}
                      >
                        <Image
                          alt=""
                          className="layout361_image"
                          height="auto"
                          loading="lazy"
                          src={image1}
                          width="auto"
                        />
                      </Link>
                      <Block className="layout361_card-content" tag="div">
                        <Block className="layout361_card-content-top" tag="div">
                          <Block
                            className="margin-bottom margin-small"
                            tag="div"
                          >
                            <Heading className="heading-style-h2" tag="h3">
                              {title2}
                            </Heading>
                          </Block>
                          <Paragraph className="text-weight-medium">
                            {text2}
                          </Paragraph>
                        </Block>
                        <Block className="margin-top margin-medium" tag="div">
                          <Block className="button-group" tag="div">
                            <Link
                              block=""
                              button={true}
                              className="button is-small"
                              options={link1}
                            >
                              {text3}
                            </Link>
                          </Block>
                        </Block>
                      </Block>
                    </Block>
                    <Block className="layout361_card" tag="div">
                      <Link
                        block="inline"
                        button={false}
                        className="layout361_image-wrapper"
                        id="w-node-c011324b-1a84-a498-2e66-bff444b59d7b-44b59d5c"
                        options={link2}
                      >
                        <Image
                          alt=""
                          className="layout361_image"
                          height="auto"
                          loading="lazy"
                          src={image2}
                          width="auto"
                        />
                      </Link>
                      <Block className="layout361_card-content" tag="div">
                        <Block className="layout361_card-content-top" tag="div">
                          <Block
                            className="margin-bottom margin-small"
                            tag="div"
                          >
                            <Heading className="heading-style-h2" tag="h3">
                              {title3}
                            </Heading>
                          </Block>
                          <Paragraph className="text-weight-medium">
                            {text4}
                          </Paragraph>
                        </Block>
                        <Block className="margin-top margin-medium" tag="div">
                          <Block className="button-group" tag="div">
                            <Link
                              block=""
                              button={true}
                              className="button is-small"
                              options={link2}
                            >
                              {text5}
                            </Link>
                          </Block>
                        </Block>
                      </Block>
                    </Block>
                  </Grid>
                </Grid>
              </Block>
            </Block>
          </Block>
        </Block>
      </Block>
    </div>
  );
}
