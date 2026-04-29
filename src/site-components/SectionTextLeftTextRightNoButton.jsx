"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Grid from "./webflow_modules/Layout/components/Grid";
import Heading from "./webflow_modules/Basic/components/Heading";
import RichText from "./webflow_modules/Basic/components/RichText";

export function SectionTextLeftTextRightNoButton({
  content = "",
  switchProp = false,
  text = "Und da steht unser Team, unsere bezaubernden Tannerhof Gastgeber im Mittelpunkt",
  title = "Last but not least: Soziale Nachhaltigkeit",
}) {
  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Block className="section_layout42" tag="section">
        <Block className="padding-global" tag="div">
          <Block className="container-large" tag="div">
            <Block className="padding-section-large" tag="div">
              <Block className="layout42_component" tag="div">
                <Grid className="layout42_content" tag="div">
                  <Block className="layout42_content-left" tag="div">
                    <Block className="margin-bottom margin-small" tag="div">
                      <Heading tag="h2">{title}</Heading>
                    </Block>
                    <Block className="text-weight-medium" tag="div">
                      {text}
                    </Block>
                  </Block>
                  <Block className="layout42_content-right" tag="div">
                    <RichText className="text-rich-text" slot="" tag="div">
                      {content}
                    </RichText>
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
