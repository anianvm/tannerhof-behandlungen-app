"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import FormButton from "./webflow_modules/Form/components/FormButton";
import FormErrorMessage from "./webflow_modules/Form/components/FormErrorMessage";
import FormForm from "./webflow_modules/Form/components/FormForm";
import FormSuccessMessage from "./webflow_modules/Form/components/FormSuccessMessage";
import FormTextInput from "./webflow_modules/Form/components/FormTextInput";
import FormWrapper from "./webflow_modules/Form/components/FormWrapper";
import Grid from "./webflow_modules/Layout/components/Grid";
import Heading from "./webflow_modules/Basic/components/Heading";
import HtmlEmbed from "./webflow_modules/Embed/components/HtmlEmbed";
import Image from "./webflow_modules/Basic/components/Image";
import Link from "./webflow_modules/Basic/components/Link";
import RichText from "./webflow_modules/Basic/components/RichText";
import * as _interactions from "./webflow_modules/interactions";

const _interactionsData = JSON.parse(
  '{"events":{"e-23":{"id":"e-23","name":"","animationType":"custom","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-7","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-2193"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"d080efa4-db7d-5199-9090-34f597912bfd","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"d080efa4-db7d-5199-9090-34f597912bfd","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":true,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":null,"direction":null,"effectIn":null},"createdOn":1634534336596}},"actionLists":{"a-7":{"id":"a-7","title":"Logo 3 [Loop]","actionItemGroups":[{"actionItems":[{"id":"a-7-n","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"","duration":30000,"target":{"useEventTarget":"CHILDREN","selector":".logo3_component","selectorGuids":["d616cac7-7e0f-8dd2-a2d3-82bc737056ca"]},"xValue":-112,"xUnit":"rem","yUnit":"PX","zUnit":"PX"}}]},{"actionItems":[{"id":"a-7-n-2","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"","duration":0,"target":{"useEventTarget":"CHILDREN","selector":".logo3_component","selectorGuids":["d616cac7-7e0f-8dd2-a2d3-82bc737056ca"]},"xValue":0,"xUnit":"rem","yUnit":"PX","zUnit":"PX"}}]}],"useFirstGroupAsInitialState":false,"createdOn":1634186546050}},"site":{"mediaQueries":[{"key":"main","min":992,"max":10000},{"key":"medium","min":768,"max":991},{"key":"small","min":480,"max":767},{"key":"tiny","min":0,"max":479}]}}'
);

export function Footer({
  content = "",
  text1 = "Neuigkeiten vom Tannerhof. Kein Spam. Sie können sich jederzeit abmelden",
  text2 = "Presse",
  text3 = "Karriere",
  text4 = "AGB",
  text5 = "Impressum",
  text6 = "Cookie &Datenschutz",
  text7 = "Consent Preferences",
  title1 = "Tannerhof News",
  title2 = "Anfahrt",
}) {
  _interactions.useInteractions(_interactionsData);

  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Block className="footer" tag="div">
        <Block
          className="footer_logo-wrapper"
          data-w-id="d080efa4-db7d-5199-9090-34f597912bfd"
          tag="section"
        >
          <Block className="logo3_component" tag="div">
            <Block className="logo3_list" tag="div">
              <Block
                className="logo3_wrapper"
                id="w-node-d080efa4-db7d-5199-9090-34f597912c00-97912bfc"
                tag="div"
              >
                <Image
                  alt=""
                  className="logo3_logo"
                  height="auto"
                  loading="lazy"
                  src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69f141cd4c3135cdae878e14_Alpenregion.png"
                  width="auto"
                />
              </Block>
              <Block
                className="logo3_wrapper"
                id="w-node-d080efa4-db7d-5199-9090-34f597912c02-97912bfc"
                tag="div"
              >
                <Image
                  alt=""
                  className="logo3_logo"
                  height="50"
                  loading="lazy"
                  src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69f1418c10ecb00bcf726791_2026_Plakette_3_Lilie_CMYK.svg"
                  width="Auto"
                />
              </Block>
              <Block
                className="logo3_wrapper"
                id="w-node-d080efa4-db7d-5199-9090-34f597912c04-97912bfc"
                tag="div"
              >
                <Image
                  alt=""
                  className="logo3_logo"
                  height="Auto"
                  loading="lazy"
                  src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69f14039cbda5cdf81a0c3e3_84-rooms.png"
                  width="auto"
                />
              </Block>
              <Block
                className="logo3_wrapper"
                id="w-node-d080efa4-db7d-5199-9090-34f597912c06-97912bfc"
                tag="div"
              >
                <Image
                  alt=""
                  className="logo3_logo"
                  height="auto"
                  loading="lazy"
                  src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69f140396fd3f5a50b12db2a_urlaubs-architektur.png"
                  width="auto"
                />
              </Block>
              <Block
                className="logo3_wrapper"
                id="w-node-d080efa4-db7d-5199-9090-34f597912c08-97912bfc"
                tag="div"
              >
                <Image
                  alt=""
                  className="logo3_logo"
                  height="auto"
                  loading="lazy"
                  src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69f141cd4c3135cdae878e14_Alpenregion.png"
                  width="auto"
                />
              </Block>
              <Block
                className="logo3_wrapper"
                id="w-node-d080efa4-db7d-5199-9090-34f597912c0a-97912bfc"
                tag="div"
              >
                <Image
                  alt=""
                  className="logo3_logo"
                  height="Auto"
                  loading="lazy"
                  src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69f14039782cbb6e3236db15_logo.svg"
                  width="auto"
                />
              </Block>
              <Block
                className="logo3_wrapper"
                id="w-node-d080efa4-db7d-5199-9090-34f597912c0c-97912bfc"
                tag="div"
              >
                <Image
                  alt=""
                  className="logo3_logo"
                  height="auto"
                  loading="lazy"
                  src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69f1418c10ecb00bcf726791_2026_Plakette_3_Lilie_CMYK.svg"
                  width="auto"
                />
              </Block>
              <Block
                className="logo3_wrapper"
                id="w-node-d080efa4-db7d-5199-9090-34f597912c0e-97912bfc"
                tag="div"
              >
                <Image
                  alt=""
                  className="logo3_logo"
                  height="auto"
                  loading="lazy"
                  src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69f1403904b083c0dec6cf87_logo-Gemeinwohl-Oekonomie_1.png"
                  width="auto"
                />
              </Block>
            </Block>
            <Block className="logo3_list" tag="div">
              <Block
                className="logo3_wrapper"
                id="w-node-d080efa4-db7d-5199-9090-34f597912c11-97912bfc"
                tag="div"
              >
                <Image
                  alt=""
                  className="logo3_logo"
                  height="auto"
                  loading="lazy"
                  src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69f14039cbda5cdf81a0c3e3_84-rooms.png"
                  width="auto"
                />
              </Block>
              <Block
                className="logo3_wrapper"
                id="w-node-d080efa4-db7d-5199-9090-34f597912c13-97912bfc"
                tag="div"
              >
                <Image
                  alt=""
                  className="logo3_logo"
                  height="auto"
                  loading="lazy"
                  src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69f1403904b083c0dec6cf87_logo-Gemeinwohl-Oekonomie_1.png"
                  width="auto"
                />
              </Block>
              <Block
                className="logo3_wrapper"
                id="w-node-d080efa4-db7d-5199-9090-34f597912c15-97912bfc"
                tag="div"
              >
                <Image
                  alt=""
                  className="logo3_logo"
                  height="auto"
                  loading="lazy"
                  src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69f141cd4c3135cdae878e14_Alpenregion.png"
                  width="auto"
                />
              </Block>
              <Block
                className="logo3_wrapper"
                id="w-node-d080efa4-db7d-5199-9090-34f597912c17-97912bfc"
                tag="div"
              >
                <Image
                  alt=""
                  className="logo3_logo"
                  height="auto"
                  loading="lazy"
                  src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69f1418c10ecb00bcf726791_2026_Plakette_3_Lilie_CMYK.svg"
                  width="auto"
                />
              </Block>
              <Block
                className="logo3_wrapper"
                id="w-node-d080efa4-db7d-5199-9090-34f597912c19-97912bfc"
                tag="div"
              >
                <Image
                  alt=""
                  className="logo3_logo"
                  height="auto"
                  loading="lazy"
                  src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69f140396fd3f5a50b12db2a_urlaubs-architektur.png"
                  width="auto"
                />
              </Block>
              <Block
                className="logo3_wrapper"
                id="w-node-d080efa4-db7d-5199-9090-34f597912c1b-97912bfc"
                tag="div"
              >
                <Image
                  alt=""
                  className="logo3_logo"
                  height="auto"
                  loading="lazy"
                  src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69f1403904b083c0dec6cf87_logo-Gemeinwohl-Oekonomie_1.png"
                  width="auto"
                />
              </Block>
              <Block
                className="logo3_wrapper"
                id="w-node-d080efa4-db7d-5199-9090-34f597912c1d-97912bfc"
                tag="div"
              >
                <Image
                  alt=""
                  className="logo3_logo"
                  height="auto"
                  loading="lazy"
                  src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69f14039cbda5cdf81a0c3e3_84-rooms.png"
                  width="auto"
                />
              </Block>
              <Block
                className="logo3_wrapper"
                id="w-node-d080efa4-db7d-5199-9090-34f597912c1f-97912bfc"
                tag="div"
              >
                <Image
                  alt=""
                  className="logo3_logo"
                  height="auto"
                  loading="lazy"
                  src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69f141f5dc5b39e202283b1f_Fallstaff.png"
                  width="auto"
                />
              </Block>
            </Block>
          </Block>
        </Block>
        <Block className="footer-wrapper color-scheme-dark" tag="footer">
          <Block className="colored-stripes_wrapper" tag="div">
            <Block className="colored_stripes-pool" tag="div" />
            <Block className="colored_stripes-culture" tag="div" />
            <Block className="colored_stripes-food" tag="div" />
            <Block className="colored_stripes-fasting" tag="div" />
            <Block className="colored_stripes-health" tag="div" />
          </Block>
          <Block className="checkin_wrapper" tag="div">
            <Block className="padding-global" tag="div">
              <Block className="padding-vertical padding-xsmall" tag="div">
                <Block className="text-align-center" tag="div">
                  <Block className="heading-style-h6" tag="div">
                    {"Check-in: ab 15 Uhr | Check-out: bis 11 Uhr"}
                  </Block>
                </Block>
              </Block>
              <Block className="footer_divider" tag="div" />
            </Block>
          </Block>
          <Block className="padding-global" tag="div">
            <Block className="container-large" tag="div">
              <Block className="padding-vertical padding-xlarge" tag="div">
                <Block className="padding-bottom padding-xxlarge" tag="div">
                  <Grid className="footer1_top-wrapper" tag="div">
                    <Block
                      className="footer1_left-wrapper"
                      id="w-node-d080efa4-db7d-5199-9090-34f597912c2d-97912bfc"
                      tag="div"
                    >
                      <Block className="margin-bottom margin-small" tag="div">
                        <Heading tag="h2">{title1}</Heading>
                        <Block tag="div">{text1}</Block>
                      </Block>
                      <FormWrapper className="footer1_form-block">
                        <FormForm
                          className="footer1_form"
                          data-name="Email Form"
                          id="email-form"
                          method="get"
                          name="email-form"
                        >
                          <FormTextInput
                            autoFocus={false}
                            className="form_input"
                            data-name="E-Mail Adresse"
                            disabled={false}
                            id="E-Mail-Adresse"
                            maxLength={256}
                            name="E-Mail-Adresse"
                            placeholder="Enter your email"
                            required={true}
                            type="email"
                          />
                          <FormButton
                            className="button is-alternate is-small"
                            data-wait="Bitte Warten..."
                            type="submit"
                            value="Anmelden"
                          />
                        </FormForm>
                        <FormSuccessMessage className="form_message-success-wrapper">
                          <Block className="form_message-success-2" tag="div">
                            <Block tag="div">
                              {"Thank you! Your submission has been received!"}
                            </Block>
                          </Block>
                        </FormSuccessMessage>
                        <FormErrorMessage className="form_message-error-wrapper">
                          <Block className="form_message-error-2" tag="div">
                            <Block tag="div">
                              {
                                "Oops! Something went wrong while submitting the form."
                              }
                            </Block>
                          </Block>
                        </FormErrorMessage>
                      </FormWrapper>
                    </Block>
                    <Block
                      className="footer1_link-column"
                      id="w-node-d080efa4-db7d-5199-9090-34f597912c3f-97912bfc"
                      tag="div"
                    >
                      <Block className="footer1_link-list" tag="div">
                        <Block
                          className="margin-bottom margin-xsmall"
                          tag="div"
                        >
                          <Heading tag="h2">{title2}</Heading>
                        </Block>
                        <Image
                          alt=""
                          height="auto"
                          loading="lazy"
                          src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e63e3af947049d79db8d4e_Germany-Map-with-Tannerhof-Location2.svg"
                          width="250"
                        />
                      </Block>
                    </Block>
                    <Block
                      className="footer1_link-column"
                      id="w-node-d080efa4-db7d-5199-9090-34f597912c45-97912bfc"
                      tag="div"
                    >
                      <Block className="margin-bottom margin-xsmall" tag="div">
                        <Image
                          alt=""
                          height="auto"
                          loading="lazy"
                          src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e6068f9568ee5ef8f9f73f_Tannerhof-Logo-White-fcf8f2.svg"
                          width="200"
                        />
                      </Block>
                      <RichText className="text-align-center" slot="" tag="div">
                        {content}
                      </RichText>
                      <Block className="margin-top margin-xsmall" tag="div">
                        <Image
                          alt=""
                          height="auto"
                          loading="lazy"
                          src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e62da96811279fad286671_zahlungsmethoden.svg"
                          width="200"
                        />
                      </Block>
                    </Block>
                  </Grid>
                </Block>
                <Block className="divider-horizontal" tag="div" />
                <Block className="padding-top padding-medium" tag="div">
                  <Block className="footer1_bottom-wrapper" tag="div">
                    <Grid className="footer1_legal-list" tag="div">
                      <Link
                        block=""
                        button={false}
                        className="footer1_legal-link"
                        options={{
                          href: "#",
                        }}
                      >
                        {text2}
                      </Link>
                      <Link
                        block=""
                        button={false}
                        className="footer1_legal-link"
                        options={{
                          href: "#",
                        }}
                      >
                        {text3}
                      </Link>
                      <Link
                        block=""
                        button={false}
                        className="footer1_legal-link"
                        options={{
                          href: "#",
                        }}
                      >
                        {text4}
                      </Link>
                      <Link
                        block=""
                        button={false}
                        className="footer1_legal-link"
                        options={{
                          href: "#",
                        }}
                      >
                        {text5}
                      </Link>
                      <Link
                        block=""
                        button={false}
                        className="footer1_legal-link"
                        options={{
                          href: "#",
                        }}
                      >
                        {text6}
                      </Link>
                      <Link
                        block=""
                        button={false}
                        className="footer1_legal-link"
                        options={{
                          href: "#",
                        }}
                      >
                        {text7}
                      </Link>
                    </Grid>
                    <Grid className="footer2_social-list" tag="div">
                      <Link
                        block="inline"
                        button={false}
                        className="footer2_social-link"
                        options={{
                          href: "#",
                        }}
                      >
                        <HtmlEmbed
                          className="icon-embed-xsmall"
                          content=""
                          value="%3Csvg%20width%3D%22100%25%22%20height%3D%22100%25%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%0A%3Cpath%20d%3D%22M22%2012.0611C22%206.50451%2017.5229%202%2012%202C6.47715%202%202%206.50451%202%2012.0611C2%2017.0828%205.65684%2021.2452%2010.4375%2022V14.9694H7.89844V12.0611H10.4375V9.84452C10.4375%207.32296%2011.9305%205.93012%2014.2146%205.93012C15.3088%205.93012%2016.4531%206.12663%2016.4531%206.12663V8.60261H15.1922C13.95%208.60261%2013.5625%209.37822%2013.5625%2010.1739V12.0611H16.3359L15.8926%2014.9694H13.5625V22C18.3432%2021.2452%2022%2017.083%2022%2012.0611Z%22%20fill%3D%22CurrentColor%22%2F%3E%0A%3C%2Fsvg%3E"
                        />
                      </Link>
                      <Link
                        block="inline"
                        button={false}
                        className="footer2_social-link"
                        options={{
                          href: "#",
                        }}
                      >
                        <HtmlEmbed
                          className="icon-embed-xsmall"
                          content=""
                          value="%3Csvg%20width%3D%22100%25%22%20height%3D%22100%25%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%0A%3Cpath%20fill-rule%3D%22evenodd%22%20clip-rule%3D%22evenodd%22%20d%3D%22M16%203H8C5.23858%203%203%205.23858%203%208V16C3%2018.7614%205.23858%2021%208%2021H16C18.7614%2021%2021%2018.7614%2021%2016V8C21%205.23858%2018.7614%203%2016%203ZM19.25%2016C19.2445%2017.7926%2017.7926%2019.2445%2016%2019.25H8C6.20735%2019.2445%204.75549%2017.7926%204.75%2016V8C4.75549%206.20735%206.20735%204.75549%208%204.75H16C17.7926%204.75549%2019.2445%206.20735%2019.25%208V16ZM16.75%208.25C17.3023%208.25%2017.75%207.80228%2017.75%207.25C17.75%206.69772%2017.3023%206.25%2016.75%206.25C16.1977%206.25%2015.75%206.69772%2015.75%207.25C15.75%207.80228%2016.1977%208.25%2016.75%208.25ZM12%207.5C9.51472%207.5%207.5%209.51472%207.5%2012C7.5%2014.4853%209.51472%2016.5%2012%2016.5C14.4853%2016.5%2016.5%2014.4853%2016.5%2012C16.5027%2010.8057%2016.0294%209.65957%2015.1849%208.81508C14.3404%207.97059%2013.1943%207.49734%2012%207.5ZM9.25%2012C9.25%2013.5188%2010.4812%2014.75%2012%2014.75C13.5188%2014.75%2014.75%2013.5188%2014.75%2012C14.75%2010.4812%2013.5188%209.25%2012%209.25C10.4812%209.25%209.25%2010.4812%209.25%2012Z%22%20fill%3D%22CurrentColor%22%2F%3E%0A%3C%2Fsvg%3E"
                        />
                      </Link>
                      <Link
                        block="inline"
                        button={false}
                        className="footer2_social-link"
                        options={{
                          href: "#",
                        }}
                      >
                        <HtmlEmbed
                          className="icon-embed-xsmall"
                          content=""
                          value="%3Csvg%20width%3D%22100%25%22%20height%3D%22100%25%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%0A%3Cpath%20d%3D%22M17.1761%204H19.9362L13.9061%2010.7774L21%2020H15.4456L11.0951%2014.4066L6.11723%2020H3.35544L9.80517%2012.7508L3%204H8.69545L12.6279%209.11262L17.1761%204ZM16.2073%2018.3754H17.7368L7.86441%205.53928H6.2232L16.2073%2018.3754Z%22%20fill%3D%22CurrentColor%22%2F%3E%0A%3C%2Fsvg%3E"
                        />
                      </Link>
                      <Link
                        block="inline"
                        button={false}
                        className="footer2_social-link"
                        options={{
                          href: "#",
                        }}
                      >
                        <HtmlEmbed
                          className="icon-embed-xsmall"
                          content=""
                          value="%3Csvg%20width%3D%22100%25%22%20height%3D%22100%25%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%0A%3Cpath%20fill-rule%3D%22evenodd%22%20clip-rule%3D%22evenodd%22%20d%3D%22M4.5%203C3.67157%203%203%203.67157%203%204.5V19.5C3%2020.3284%203.67157%2021%204.5%2021H19.5C20.3284%2021%2021%2020.3284%2021%2019.5V4.5C21%203.67157%2020.3284%203%2019.5%203H4.5ZM8.52076%207.00272C8.52639%207.95897%207.81061%208.54819%206.96123%208.54397C6.16107%208.53975%205.46357%207.90272%205.46779%207.00413C5.47201%206.15897%206.13998%205.47975%207.00764%205.49944C7.88795%205.51913%208.52639%206.1646%208.52076%207.00272ZM12.2797%209.76176H9.75971H9.7583V18.3216H12.4217V18.1219C12.4217%2017.742%2012.4214%2017.362%2012.4211%2016.9819V16.9818V16.9816V16.9815V16.9812C12.4203%2015.9674%2012.4194%2014.9532%2012.4246%2013.9397C12.426%2013.6936%2012.4372%2013.4377%2012.5005%2013.2028C12.7381%2012.3253%2013.5271%2011.7586%2014.4074%2011.8979C14.9727%2011.9864%2015.3467%2012.3141%2015.5042%2012.8471C15.6013%2013.1803%2015.6449%2013.5389%2015.6491%2013.8863C15.6605%2014.9339%2015.6589%2015.9815%2015.6573%2017.0292V17.0294C15.6567%2017.3992%2015.6561%2017.769%2015.6561%2018.1388V18.3202H18.328V18.1149C18.328%2017.6629%2018.3278%2017.211%2018.3275%2016.7591V16.759V16.7588C18.327%2015.6293%2018.3264%2014.5001%2018.3294%2013.3702C18.3308%2012.8597%2018.276%2012.3563%2018.1508%2011.8627C17.9638%2011.1286%2017.5771%2010.5211%2016.9485%2010.0824C16.5027%209.77019%2016.0133%209.5691%2015.4663%209.5466C15.404%209.54401%2015.3412%209.54062%2015.2781%209.53721L15.2781%209.53721L15.2781%209.53721C14.9984%209.52209%2014.7141%209.50673%2014.4467%209.56066C13.6817%209.71394%2013.0096%2010.0641%2012.5019%2010.6814C12.4429%2010.7522%2012.3852%2010.8241%2012.2991%2010.9314L12.2991%2010.9315L12.2797%2010.9557V9.76176ZM5.68164%2018.3244H8.33242V9.76733H5.68164V18.3244Z%22%20fill%3D%22CurrentColor%22%2F%3E%0A%3C%2Fsvg%3E"
                        />
                      </Link>
                      <Link
                        block="inline"
                        button={false}
                        className="footer2_social-link"
                        options={{
                          href: "#",
                        }}
                      >
                        <HtmlEmbed
                          className="icon-embed-xsmall"
                          content=""
                          value="%3Csvg%20width%3D%22100%25%22%20height%3D%22100%25%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%0A%3Cpath%20fill-rule%3D%22evenodd%22%20clip-rule%3D%22evenodd%22%20d%3D%22M20.5686%204.77345C21.5163%205.02692%2022.2555%205.76903%2022.5118%206.71673C23.1821%209.42042%2023.1385%2014.5321%2022.5259%2017.278C22.2724%2018.2257%2021.5303%2018.965%2020.5826%2019.2213C17.9071%2019.8831%205.92356%2019.8015%203.40294%2019.2213C2.45524%2018.9678%201.71595%2018.2257%201.45966%2017.278C0.827391%2014.7011%200.871044%209.25144%201.44558%206.73081C1.69905%205.78311%202.44116%205.04382%203.38886%204.78753C6.96561%204.0412%2019.2956%204.282%2020.5686%204.77345ZM9.86682%208.70227L15.6122%2011.9974L9.86682%2015.2925V8.70227Z%22%20fill%3D%22CurrentColor%22%2F%3E%0A%3C%2Fsvg%3E"
                        />
                      </Link>
                    </Grid>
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
