"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Heading from "./webflow_modules/Basic/components/Heading";
import Image from "./webflow_modules/Basic/components/Image";
import Link from "./webflow_modules/Basic/components/Link";
import Paragraph from "./webflow_modules/Basic/components/Paragraph";

export function HeroFullImage({
  groErStern = true,
  image = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e618381653c8a7e5237f3f_Badeharpfe_a%2Cm_Tannerhof_mit_Blick_in_die_Berge.jpg",

  link1 = {
    href: "#",
  },

  link2 = {
    href: "#",
  },

  text1 = (
    <>
      {
        "Gesucht…gefunden! Ein Zuhause auf Zeit. In Bayrischzell, umgeben von duftenden Almwiesen, kristallklaren Bergseen, Tälern und Bergen."
      }
      <br />
      {"Ein Rückzugsort mit Charakter."}
    </>
  ),
  text2 = "Entspannung &Genuss",
  text3 = "Heilfasten &Gesundheit",
  title = "Mein Versteck in den Bergen",
}) {
  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Block className="section_header30 text-color-white" tag="header">
        <Block className="padding-global" tag="div">
          <Block className="container-large" tag="div">
            <Block className="header30_content" tag="div">
              <Block className="padding-section-small" tag="div">
                <Block className="header30_content-wrapper" tag="div">
                  {!groErStern ? (
                    <Block className="tannerhof_star_wrapper-small" tag="div" />
                  ) : null}
                  {groErStern ? (
                    <Block className="tannerhof_star_wrapper-big" tag="div" />
                  ) : null}
                  <Block className="text-align-center" tag="div">
                    <Block className="max-width-full align-center" tag="div">
                      <Block className="margin-bottom margin-small" tag="div">
                        <Heading tag="h1">{title}</Heading>
                      </Block>
                      <Paragraph className="text-weight-bold">
                        {text1}
                      </Paragraph>
                      <Block className="margin-top margin-medium" tag="div">
                        <Block className="button-group is-center" tag="div">
                          <Link
                            block=""
                            button={true}
                            className="button is-secondary is-alternate"
                            options={link1}
                          >
                            {text2}
                          </Link>
                          <Link
                            block=""
                            button={true}
                            className="button is-secondary is-alternate"
                            options={link2}
                          >
                            {text3}
                          </Link>
                        </Block>
                      </Block>
                    </Block>
                  </Block>
                </Block>
              </Block>
            </Block>
          </Block>
        </Block>
        <Block className="header30_background-image-wrapper" tag="div">
          <Block className="image-overlay-layer" tag="div" />
          <Image
            alt=""
            className="header30_background-image"
            height="auto"
            loading="eager"
            src={image}
            width="auto"
          />
        </Block>
      </Block>
    </div>
  );
}
