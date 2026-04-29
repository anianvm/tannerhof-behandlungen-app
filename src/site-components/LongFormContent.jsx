"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Heading from "./webflow_modules/Basic/components/Heading";
import RichText from "./webflow_modules/Basic/components/RichText";

export function LongFormContent({
  content = "",
  title = "Short heading goes here",
}) {
  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Block className="section_content7" tag="section">
        <Block className="padding-global" tag="div">
          <Block className="container-large" tag="div">
            <Block className="padding-section-large" tag="div">
              <Block className="content7_component" tag="div">
                <Block className="max-width-large align-center" tag="div">
                  <Block className="content7_content-wrapper" tag="div">
                    <Block className="margin-bottom margin-small" tag="div">
                      <Heading
                        id="w-node-fdcc3b33-6cba-6b2b-d94d-d747bf29007e-bf290076"
                        tag="h2"
                      >
                        {title}
                      </Heading>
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
