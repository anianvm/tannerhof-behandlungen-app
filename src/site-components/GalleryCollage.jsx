"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Grid from "./webflow_modules/Layout/components/Grid";
import HtmlEmbed from "./webflow_modules/Embed/components/HtmlEmbed";
import Image from "./webflow_modules/Basic/components/Image";
import NotSupported from "./webflow_modules/Builtin/components/NotSupported";

export function GalleryCollage({
  backgroundColor = false,
  image = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e642a373313fead0fe3da3_See%20Tannerhof%20Immune%20Booster.jpg",
}) {
  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Block className="section_collage-gallery" tag="section">
        {backgroundColor ? (
          <Block className="background-color-white" tag="div" />
        ) : null}
        <Block className="padding-global" tag="div">
          <HtmlEmbed
            className="code-embed-hidden"
            content=""
            value="%3Cstyle%3E%0A%20%20.code-embed-hidden%20%7B%0A%20%20%20%20display%3A%20none%20!important%3B%0A%20%20%7D%0A%0A%20%20.gallery-link%20%7B%0A%20%20%20%20display%3A%20block%3B%0A%20%20%20%20width%3A%20100%25%3B%0A%20%20%20%20will-change%3A%20transform%3B%0A%20%20%7D%0A%0A%20%20.gallery-image-wrap%20%7B%0A%20%20%20%20position%3A%20relative%3B%0A%20%20%20%20overflow%3A%20hidden%3B%0A%20%20%20%20width%3A%20100%25%3B%0A%20%20%7D%0A%0A%20%20.gallery-image-wrap%20img%20%7B%0A%20%20%20%20display%3A%20block%3B%0A%20%20%20%20width%3A%20100%25%3B%0A%20%20%20%20height%3A%20auto%3B%0A%20%20%20%20transform%3A%20scale(1)%3B%0A%20%20%20%20transition%3A%20transform%20700ms%20cubic-bezier(0.22%2C%201%2C%200.36%2C%201)%3B%0A%20%20%20%20will-change%3A%20transform%3B%0A%20%20%7D%0A%0A%20%20.gallery-link%3Ahover%20.gallery-image-wrap%20img%20%7B%0A%20%20%20%20transform%3A%20scale(1.06)%3B%0A%20%20%7D%0A%3C%2Fstyle%3E%0A%0A%3Cscript%3E%0Afunction%20initGalleryRepel()%20%7B%0A%20%20const%20zone%20%3D%20document.querySelector('.gallery-repel-zone')%3B%0A%20%20if%20(!zone)%20return%3B%0A%0A%20%20const%20items%20%3D%20Array.from(zone.querySelectorAll('.gallery-link'))%3B%0A%20%20if%20(!items.length)%20return%3B%0A%0A%20%20const%20RADIUS%20%3D%20800%3B%0A%20%20const%20STRENGTH%20%3D%2020%3B%0A%20%20const%20EASE%20%3D%200.15%3B%0A%0A%20%20const%20state%20%3D%20items.map(el%20%3D%3E%20(%7B%0A%20%20%20%20el%2C%20tx%3A%200%2C%20ty%3A%200%2C%20dx%3A%200%2C%20dy%3A%200%2C%20rect%3A%20null%0A%20%20%7D))%3B%0A%0A%20%20let%20mouseX%20%3D%200%2C%20mouseY%20%3D%200%3B%0A%20%20let%20active%20%3D%20false%3B%0A%20%20let%20rafId%20%3D%20null%3B%0A%0A%20%20function%20updateRects()%20%7B%0A%20%20%20%20state.forEach(s%20%3D%3E%20%7B%20s.rect%20%3D%20s.el.getBoundingClientRect()%3B%20%7D)%3B%0A%20%20%7D%0A%0A%20%20function%20onMove(e)%20%7B%0A%20%20%20%20mouseX%20%3D%20e.clientX%3B%0A%20%20%20%20mouseY%20%3D%20e.clientY%3B%0A%20%20%20%20if%20(!active)%20%7B%0A%20%20%20%20%20%20active%20%3D%20true%3B%0A%20%20%20%20%20%20updateRects()%3B%0A%20%20%20%20%20%20if%20(!rafId)%20loop()%3B%0A%20%20%20%20%7D%0A%20%20%7D%0A%0A%20%20function%20onLeave()%20%7B%0A%20%20%20%20active%20%3D%20false%3B%0A%20%20%20%20state.forEach(s%20%3D%3E%20%7B%20s.dx%20%3D%200%3B%20s.dy%20%3D%200%3B%20%7D)%3B%0A%20%20%20%20if%20(!rafId)%20loop()%3B%0A%20%20%7D%0A%0A%20%20function%20loop()%20%7B%0A%20%20%20%20let%20moving%20%3D%20false%3B%0A%20%20%20%20state.forEach(s%20%3D%3E%20%7B%0A%20%20%20%20%20%20if%20(active%20%26%26%20s.rect)%20%7B%0A%20%20%20%20%20%20%20%20const%20cx%20%3D%20s.rect.left%20%2B%20s.rect.width%20%2F%202%3B%0A%20%20%20%20%20%20%20%20const%20cy%20%3D%20s.rect.top%20%2B%20s.rect.height%20%2F%202%3B%0A%20%20%20%20%20%20%20%20const%20vx%20%3D%20cx%20-%20mouseX%3B%0A%20%20%20%20%20%20%20%20const%20vy%20%3D%20cy%20-%20mouseY%3B%0A%20%20%20%20%20%20%20%20const%20dist%20%3D%20Math.hypot(vx%2C%20vy)%3B%0A%20%20%20%20%20%20%20%20if%20(dist%20%3C%20RADIUS)%20%7B%0A%20%20%20%20%20%20%20%20%20%20const%20falloff%20%3D%201%20-%20dist%20%2F%20RADIUS%3B%0A%20%20%20%20%20%20%20%20%20%20const%20nx%20%3D%20vx%20%2F%20(dist%20%7C%7C%201)%3B%0A%20%20%20%20%20%20%20%20%20%20const%20ny%20%3D%20vy%20%2F%20(dist%20%7C%7C%201)%3B%0A%20%20%20%20%20%20%20%20%20%20s.dx%20%3D%20nx%20*%20STRENGTH%20*%20falloff%3B%0A%20%20%20%20%20%20%20%20%20%20s.dy%20%3D%20ny%20*%20STRENGTH%20*%20falloff%3B%0A%20%20%20%20%20%20%20%20%7D%20else%20%7B%0A%20%20%20%20%20%20%20%20%20%20s.dx%20%3D%200%3B%0A%20%20%20%20%20%20%20%20%20%20s.dy%20%3D%200%3B%0A%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20s.tx%20%2B%3D%20(s.dx%20-%20s.tx)%20*%20EASE%3B%0A%20%20%20%20%20%20s.ty%20%2B%3D%20(s.dy%20-%20s.ty)%20*%20EASE%3B%0A%20%20%20%20%20%20s.el.style.transform%20%3D%20%60translate3d(%24%7Bs.tx.toFixed(2)%7Dpx%2C%20%24%7Bs.ty.toFixed(2)%7Dpx%2C%200)%60%3B%0A%20%20%20%20%20%20if%20(Math.abs(s.tx%20-%20s.dx)%20%3E%200.05%20%7C%7C%20Math.abs(s.ty%20-%20s.dy)%20%3E%200.05)%20%7B%0A%20%20%20%20%20%20%20%20moving%20%3D%20true%3B%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%7D)%3B%0A%20%20%20%20if%20(active%20%7C%7C%20moving)%20%7B%0A%20%20%20%20%20%20rafId%20%3D%20requestAnimationFrame(loop)%3B%0A%20%20%20%20%7D%20else%20%7B%0A%20%20%20%20%20%20rafId%20%3D%20null%3B%0A%20%20%20%20%7D%0A%20%20%7D%0A%0A%20%20zone.addEventListener('mousemove'%2C%20onMove)%3B%0A%20%20zone.addEventListener('mouseleave'%2C%20onLeave)%3B%0A%20%20window.addEventListener('resize'%2C%20updateRects)%3B%0A%20%20window.addEventListener('scroll'%2C%20updateRects%2C%20%7B%20passive%3A%20true%20%7D)%3B%0A%7D%0A%0Aif%20(document.readyState%20%3D%3D%3D%20'loading')%20%7B%0A%20%20document.addEventListener('DOMContentLoaded'%2C%20initGalleryRepel)%3B%0A%7D%20else%20%7B%0A%20%20initGalleryRepel()%3B%0A%7D%0A%3C%2Fscript%3E"
          />
          <Block className="container-large" tag="div">
            <Block className="padding-section-medium" tag="div">
              <Block
                className="collage-gallery_layout gallery-repel-zone"
                tag="div"
              >
                <Grid
                  className="collage-column"
                  id="w-node-_553c2a5e-129f-8ded-5b1f-bb32de677ace-de677ac9"
                  tag="div"
                >
                  <Block className="collage-item-1" tag="div">
                    <Block className="padding-top padding-xxsmall" tag="div">
                      <NotSupported _atom="Lightbox Wrapper" />
                    </Block>
                  </Block>
                  <Block className="collage-item-2" tag="div">
                    <Block className="padding-top padding-xsmall" tag="div">
                      <NotSupported _atom="Lightbox Wrapper" />
                    </Block>
                  </Block>
                  <Block className="collage-item-3" tag="div">
                    <Block className="padding-top padding-medium" tag="div">
                      <NotSupported _atom="Lightbox Wrapper" />
                    </Block>
                  </Block>
                </Grid>
                <Grid
                  className="collage-column"
                  id="w-node-_553c2a5e-129f-8ded-5b1f-bb32de677adb-de677ac9"
                  tag="div"
                >
                  <Block className="collage-item-4" tag="div">
                    <Block className="padding-top padding-huge" tag="div">
                      <NotSupported _atom="Lightbox Wrapper" />
                    </Block>
                  </Block>
                  <Block className="collage-item-5" tag="div">
                    <Block className="padding-top padding-large" tag="div">
                      <NotSupported _atom="Lightbox Wrapper" />
                    </Block>
                  </Block>
                  <Block className="collage-item-6" tag="div">
                    <Block className="padding-top padding-medium" tag="div">
                      <NotSupported _atom="Lightbox Wrapper" />
                    </Block>
                  </Block>
                </Grid>
                <Grid
                  className="collage-column"
                  id="w-node-_553c2a5e-129f-8ded-5b1f-bb32de677ae8-de677ac9"
                  tag="div"
                >
                  <Block className="collage-item-7" tag="div">
                    <Block className="padding-top padding-large" tag="div">
                      <NotSupported _atom="Lightbox Wrapper" />
                    </Block>
                  </Block>
                  <Block className="collage-item-8" tag="div">
                    <Block className="margin-top-negative" tag="div">
                      <NotSupported _atom="Lightbox Wrapper" />
                    </Block>
                  </Block>
                  <Block className="collage-item-6" tag="div">
                    <Block className="padding-top padding-medium" tag="div">
                      <NotSupported _atom="Lightbox Wrapper" />
                    </Block>
                  </Block>
                </Grid>
                <Grid
                  className="collage-column"
                  id="w-node-_553c2a5e-129f-8ded-5b1f-bb32de677af5-de677ac9"
                  tag="div"
                >
                  <Block className="collage-item-9" tag="div">
                    <Block className="padding-top padding-large" tag="div">
                      <NotSupported _atom="Lightbox Wrapper" />
                    </Block>
                  </Block>
                  <Block className="collage-item-10" tag="div">
                    <Block className="margin-top" tag="div">
                      <NotSupported _atom="Lightbox Wrapper" />
                    </Block>
                  </Block>
                  <Block className="collage-item-11" tag="div">
                    <Block className="padding-top padding-medium" tag="div">
                      <NotSupported _atom="Lightbox Wrapper" />
                    </Block>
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
