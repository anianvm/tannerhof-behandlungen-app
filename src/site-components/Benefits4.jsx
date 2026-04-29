"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Grid from "./webflow_modules/Layout/components/Grid";
import Heading from "./webflow_modules/Basic/components/Heading";
import Image from "./webflow_modules/Basic/components/Image";
import Paragraph from "./webflow_modules/Basic/components/Paragraph";

export function Benefits4({
  image1 = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e5f641dc40b6b8696972f3_Placeholder%20Image%20-%20Landscape.svg",
  image2 = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e5f641dc40b6b8696972f3_Placeholder%20Image%20-%20Landscape.svg",
  image3 = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e5f641dc40b6b8696972f3_Placeholder%20Image%20-%20Landscape.svg",
  image4 = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e5f641dc40b6b8696972f3_Placeholder%20Image%20-%20Landscape.svg",
  switchProp = false,
  text1 = "Wellness heißt Wohlfühlen. Kombinieren Sie Ihre Erholung mit Gesundheit: Raum und Zeit für Ihren Gesundheits-Check mit entspannten Ärzten. Ganz ohne Alltagsstress und Wartezeiten.",
  text2 = "Profitieren Sie von integrativer Medizin und Naturheilverfahren in vierter Generation. Was 1905 begann, wächst bis heute.",
  text3 = "Hier wird gesprochen, viel gefragt und noch mehr zugehört. So klären sich Ihre Ziele und Wünsche und so kann gemeinsam mit Ihnen ein individueller Diagnostik- und Behandlungsplan für die Zeit am Tannerhof erstellt werden.",
  text4 = "Von ärztlicher Beratung über Höhentraining (IHHT) und Ozon-Infusionen bis zu Leistungsdiagnostik, Ernährungsberatung, Faszien- und Physiotherapie, Atemtherapie sowie psychologische und ganzheitliche Coachings – Ihre Gesundheits-Experten an einem Ort.",
  title1 = (
    <>
      {"Warum Gesundheit und Auszeit"}
      <br />
      {"am Tannerhof perfekt zusammenpassen"}
    </>
  ),
  title2 = (
    <>
      {"Wellness & "}
      <br />
      {"Gesundheit vereint"}
    </>
  ),
  title3 = "Medizinische Expertise in vierter Generation",
  title4 = "Echte Sprechstunden",
  title5 = "Alles unter einem Dach",
}) {
  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Block className="section_layout179" tag="section">
        <Block className="padding-global" tag="div">
          <Block className="container-medium" tag="div">
            <Block className="padding-section-large" tag="div">
              <Block className="layout179_component" tag="div">
                <Block className="margin-bottom margin-xxlarge" tag="div">
                  <Block className="text-align-center" tag="div">
                    <Block className="max-width-large align-center" tag="div">
                      <Heading tag="h1">{title1}</Heading>
                    </Block>
                  </Block>
                </Block>
                <Grid className="layout179_content" tag="div">
                  <Block className="layout179_item" tag="div">
                    <Block className="margin-bottom margin-medium" tag="div">
                      <Block className="layout179_image-wrapper" tag="div">
                        <Image
                          alt=""
                          className="layout179_image"
                          height="auto"
                          loading="lazy"
                          src={image1}
                          width="auto"
                        />
                      </Block>
                    </Block>
                    <Block className="margin-bottom margin-small" tag="div">
                      <Heading className="heading-style-h2" tag="h3">
                        {title2}
                      </Heading>
                    </Block>
                    <Paragraph className="text-weight-medium">
                      {text1}
                    </Paragraph>
                  </Block>
                  <Block className="layout179_item" tag="div">
                    <Block className="margin-bottom margin-medium" tag="div">
                      <Block className="layout179_image-wrapper" tag="div">
                        <Image
                          alt=""
                          className="layout179_image"
                          height="auto"
                          loading="lazy"
                          src={image2}
                          width="auto"
                        />
                      </Block>
                    </Block>
                    <Block className="margin-bottom margin-small" tag="div">
                      <Heading className="heading-style-h2" tag="h3">
                        {title3}
                      </Heading>
                    </Block>
                    <Paragraph className="text-weight-medium">
                      {text2}
                    </Paragraph>
                  </Block>
                  <Block
                    className="layout179_item"
                    id="w-node-ffd4c1c8-8aaa-17bb-dbba-e14e50794b07-50794ae6"
                    tag="div"
                  >
                    <Block className="margin-bottom margin-medium" tag="div">
                      <Block className="layout179_image-wrapper" tag="div">
                        <Image
                          alt=""
                          className="layout179_image"
                          height="auto"
                          loading="lazy"
                          src={image3}
                          width="auto"
                        />
                      </Block>
                    </Block>
                    <Block className="margin-bottom margin-small" tag="div">
                      <Heading className="heading-style-h2" tag="h3">
                        {title4}
                      </Heading>
                    </Block>
                    <Paragraph className="text-weight-medium">
                      {text3}
                    </Paragraph>
                  </Block>
                  <Block
                    className="layout179_item"
                    id="w-node-ffd4c1c8-8aaa-17bb-dbba-e14e50794b10-50794ae6"
                    tag="div"
                  >
                    <Block className="margin-bottom margin-medium" tag="div">
                      <Block className="layout179_image-wrapper" tag="div">
                        <Image
                          alt=""
                          className="layout179_image"
                          height="auto"
                          loading="lazy"
                          src={image4}
                          width="auto"
                        />
                      </Block>
                    </Block>
                    <Block className="margin-bottom margin-small" tag="div">
                      <Heading className="heading-style-h2" tag="h3">
                        {title5}
                      </Heading>
                    </Block>
                    <Paragraph className="text-weight-medium">
                      {text4}
                    </Paragraph>
                  </Block>
                </Grid>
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
