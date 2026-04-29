"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";

export function PageTitleGesundheit({ text = "Spa" }) {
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
            <Block className="page-title text-color-gesundheit" tag="div">
              {text}
            </Block>
          </Block>
        </Block>
      </Block>
    </div>
  );
}
