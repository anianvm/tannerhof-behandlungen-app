"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Heading from "./webflow_modules/Basic/components/Heading";
import RichText from "./webflow_modules/Basic/components/RichText";

export function TextCenter({
  backgroundColorWhite = false,
  content = "",
  title = "Short heading here",
}) {
  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Block className="section_header64" tag="header">
        {backgroundColorWhite ? (
          <Block className="background-color-white" tag="div" />
        ) : null}
        <Block className="padding-global" tag="div">
          <Block className="container-large" tag="div">
            <Block className="padding-section-large" tag="div">
              <Block className="header64_component" tag="div">
                <Block className="text-align-center" tag="div">
                  <Block className="max-width-large align-center" tag="div">
                    <Block className="margin-bottom margin-small" tag="div">
                      <Heading tag="h1">{title}</Heading>
                    </Block>
                    <RichText className="text-rich-text" slot="" tag="div">
                      {content}
                    </RichText>
                  </Block>
                </Block>
              </Block>
            </Block>
          </Block>
        </Block>
      </Block>
    </div>
  );
}
