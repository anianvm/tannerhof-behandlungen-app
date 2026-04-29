"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Link from "./webflow_modules/Basic/components/Link";

export function CtaBarBookingMobile({}) {
  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Block className="cta-bar_booking_mobile" tag="div">
        <Block className="padding-global" tag="div">
          <Block className="container-large" tag="div">
            <Block className="padding-vertical padding-xxsmall" tag="div">
              <Block className="button-group is-center" tag="div">
                <Link
                  block=""
                  button={true}
                  className="button"
                  options={{
                    href: "#",
                  }}
                >
                  {"Buchen"}
                </Link>
                <Link
                  block=""
                  button={true}
                  className="button is-secondary"
                  options={{
                    href: "https://tannerhof-6aada6.webflow.io/anfrage",
                  }}
                >
                  {"Anfragen"}
                </Link>
              </Block>
            </Block>
          </Block>
        </Block>
      </Block>
    </div>
  );
}
