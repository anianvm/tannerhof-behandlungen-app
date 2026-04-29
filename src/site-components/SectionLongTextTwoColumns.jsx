"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Heading from "./webflow_modules/Basic/components/Heading";
import RichText from "./webflow_modules/Basic/components/RichText";

export function SectionLongTextTwoColumns({
  content = "",
  switchProp = false,
  title = "Was machen wir",
}) {
  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Block className="section_long-text-two-columns" tag="section">
        <Block className="padding-global" tag="div">
          <Block className="container-large" tag="div">
            <Block className="padding-section-large" tag="div">
              <Block className="margin-bottom margin-xxlarge" tag="div">
                <Block className="text-align-center" tag="div">
                  <Heading className="heading-style-h1" tag="h2">
                    {title}
                  </Heading>
                </Block>
              </Block>
              <RichText
                className="text-rich-text is-two-column"
                slot=""
                tag="div"
              >
                {content}
              </RichText>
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
