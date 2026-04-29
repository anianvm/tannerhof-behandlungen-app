"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Grid from "./webflow_modules/Layout/components/Grid";
import Heading from "./webflow_modules/Basic/components/Heading";
import Image from "./webflow_modules/Basic/components/Image";
import Paragraph from "./webflow_modules/Basic/components/Paragraph";

export function ImageLeftTextRightNoButton({
  backgroundColorWhite = false,
  image = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e6410897bf69382cb82934_Hu%CC%88ttenturm%20Zimmer%20Bett%20Blick.JPG",
  text = (
    <>
      {
        "Der Musiker Jan Müller der Band Tocotronic hat beim Zivildienst eine ältere Dame namens Elsa Bablitzka betreut. Daraus hat sich eine Brieffreundschaft entwickelt."
      }
      <br />
      <br />
      {
        "Frau Bablitzka, die 1994 gestorben ist, hatte eine sehr eigentümliche Handschrift, die wie eine Mischung aus Sütterlin-Schrift und zeitgenössischer Schrift aussieht. Sie hat auch mit sehr viel Wut geschrieben. Das war eine sehr wütende Frau. Und eine große Künstlerin, die leider nicht in die Kunstgeschichte eingegangen ist. Aus diesen Briefen der Elsa Bablitzka hat Jan Müller den Spruch entnommen und wir ihn als Überschrift entliehen."
      }
      <br />
      <br />
      {"Herzlichen Dank."}
    </>
  ),
  title = "Woher stammt »WIE WIR LEBEN WOLLEN«?",
}) {
  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Block className="section_layout192" tag="section">
        {backgroundColorWhite ? (
          <Block className="background-color-white" tag="div" />
        ) : null}
        <Block className="padding-global" tag="div">
          <Block className="container-large" tag="div">
            <Block className="padding-section-medium" tag="div">
              <Block className="layout192_component" tag="div">
                <Grid className="layout192_content" tag="div">
                  <Block className="layout192_image-wrapper" tag="div">
                    <Image
                      alt=""
                      className="imagenozoom_image"
                      height="auto"
                      loading="lazy"
                      src={image}
                      width="auto"
                    />
                  </Block>
                  <Block
                    className="layout192_content-right"
                    id="w-node-f7f32ba2-bc02-7636-29c9-7622afcf0ec2-afcf0eba"
                    tag="div"
                  >
                    <Block className="margin-bottom margin-small" tag="div">
                      <Heading tag="h2">{title}</Heading>
                    </Block>
                    <Paragraph>{text}</Paragraph>
                  </Block>
                </Grid>
              </Block>
            </Block>
          </Block>
        </Block>
      </Block>
    </div>
  );
}
