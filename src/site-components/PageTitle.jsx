"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";

export function PageTitle({ text = "Tannerhof" }) {
  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Block className="page-title" tag="div">
        <Block className="page-title-cut" tag="div">
          <Block className="page-title-wrapper" tag="div">
            <Block className="page-title" tag="div">
              {text}
            </Block>
          </Block>
        </Block>
      </Block>
    </div>
  );
}
