"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import DropdownLink from "./webflow_modules/Dropdown/components/DropdownLink";
import DropdownList from "./webflow_modules/Dropdown/components/DropdownList";
import DropdownToggle from "./webflow_modules/Dropdown/components/DropdownToggle";
import DropdownWrapper from "./webflow_modules/Dropdown/components/DropdownWrapper";
import HtmlEmbed from "./webflow_modules/Embed/components/HtmlEmbed";
import Image from "./webflow_modules/Basic/components/Image";
import Link from "./webflow_modules/Basic/components/Link";
import NavbarBrand from "./webflow_modules/Navbar/components/NavbarBrand";
import NavbarButton from "./webflow_modules/Navbar/components/NavbarButton";
import NavbarLink from "./webflow_modules/Navbar/components/NavbarLink";
import NavbarMenu from "./webflow_modules/Navbar/components/NavbarMenu";
import NavbarWrapper from "./webflow_modules/Navbar/components/NavbarWrapper";
import NotSupported from "./webflow_modules/Builtin/components/NotSupported";
import * as _interactions from "./webflow_modules/interactions";

const _interactionsData = JSON.parse(
  '{"events":{"e":{"id":"e","name":"","animationType":"preset","eventTypeId":"NAVBAR_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-591"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"0488fe4a-d746-8441-f901-eca5054ada5e","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"0488fe4a-d746-8441-f901-eca5054ada5e","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1626169409644},"e-2":{"id":"e-2","name":"","animationType":"preset","eventTypeId":"NAVBAR_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-2","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-394"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"0488fe4a-d746-8441-f901-eca5054ada5e","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"0488fe4a-d746-8441-f901-eca5054ada5e","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1626169409644},"e-3":{"id":"e-3","name":"","animationType":"custom","eventTypeId":"DROPDOWN_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-3","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-4"}},"mediaQueries":["main"],"target":{"id":"69e5f641dc40b6b8696972c6|4cc503f4-8b45-b8d3-1cc6-149cc4c390c3","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"69e5f641dc40b6b8696972c6|4cc503f4-8b45-b8d3-1cc6-149cc4c390c3","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1653380951118},"e-4":{"id":"e-4","name":"","animationType":"custom","eventTypeId":"DROPDOWN_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-4","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-3"}},"mediaQueries":["main"],"target":{"id":"69e5f641dc40b6b8696972c6|4cc503f4-8b45-b8d3-1cc6-149cc4c390c3","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"69e5f641dc40b6b8696972c6|4cc503f4-8b45-b8d3-1cc6-149cc4c390c3","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1653380951130},"e-5":{"id":"e-5","name":"","animationType":"custom","eventTypeId":"DROPDOWN_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-5","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-6"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"69e5f641dc40b6b8696972c6|4cc503f4-8b45-b8d3-1cc6-149cc4c390c3","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"69e5f641dc40b6b8696972c6|4cc503f4-8b45-b8d3-1cc6-149cc4c390c3","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1653381437052},"e-6":{"id":"e-6","name":"","animationType":"custom","eventTypeId":"DROPDOWN_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-6","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-5"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"69e5f641dc40b6b8696972c6|4cc503f4-8b45-b8d3-1cc6-149cc4c390c3","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"69e5f641dc40b6b8696972c6|4cc503f4-8b45-b8d3-1cc6-149cc4c390c3","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1653381437064},"e-7":{"id":"e-7","name":"","animationType":"preset","eventTypeId":"DROPDOWN_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-3","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-8"}},"mediaQueries":["main"],"target":{"id":"69e5f641dc40b6b8696972c6|e5b609bf-f4cc-2fe7-426a-32afa13ea799","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"69e5f641dc40b6b8696972c6|e5b609bf-f4cc-2fe7-426a-32afa13ea799","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1776683681283},"e-8":{"id":"e-8","name":"","animationType":"preset","eventTypeId":"DROPDOWN_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-4","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-7"}},"mediaQueries":["main"],"target":{"id":"69e5f641dc40b6b8696972c6|e5b609bf-f4cc-2fe7-426a-32afa13ea799","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"69e5f641dc40b6b8696972c6|e5b609bf-f4cc-2fe7-426a-32afa13ea799","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1776683681283},"e-9":{"id":"e-9","name":"","animationType":"preset","eventTypeId":"DROPDOWN_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-5","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-10"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"69e5f641dc40b6b8696972c6|e5b609bf-f4cc-2fe7-426a-32afa13ea799","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"69e5f641dc40b6b8696972c6|e5b609bf-f4cc-2fe7-426a-32afa13ea799","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1776683681283},"e-10":{"id":"e-10","name":"","animationType":"preset","eventTypeId":"DROPDOWN_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-6","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-9"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"69e5f641dc40b6b8696972c6|e5b609bf-f4cc-2fe7-426a-32afa13ea799","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"69e5f641dc40b6b8696972c6|e5b609bf-f4cc-2fe7-426a-32afa13ea799","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1776683681283},"e-11":{"id":"e-11","name":"","animationType":"preset","eventTypeId":"DROPDOWN_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-3","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-12"}},"mediaQueries":["main"],"target":{"id":"69e5f641dc40b6b8696972c6|c08c7a8e-a65b-312d-6543-0c8ccfea8c2b","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"69e5f641dc40b6b8696972c6|c08c7a8e-a65b-312d-6543-0c8ccfea8c2b","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1776683687889},"e-12":{"id":"e-12","name":"","animationType":"preset","eventTypeId":"DROPDOWN_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-4","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-11"}},"mediaQueries":["main"],"target":{"id":"69e5f641dc40b6b8696972c6|c08c7a8e-a65b-312d-6543-0c8ccfea8c2b","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"69e5f641dc40b6b8696972c6|c08c7a8e-a65b-312d-6543-0c8ccfea8c2b","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1776683687889},"e-13":{"id":"e-13","name":"","animationType":"preset","eventTypeId":"DROPDOWN_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-5","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-14"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"69e5f641dc40b6b8696972c6|c08c7a8e-a65b-312d-6543-0c8ccfea8c2b","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"69e5f641dc40b6b8696972c6|c08c7a8e-a65b-312d-6543-0c8ccfea8c2b","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1776683687889},"e-14":{"id":"e-14","name":"","animationType":"preset","eventTypeId":"DROPDOWN_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-6","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-13"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"69e5f641dc40b6b8696972c6|c08c7a8e-a65b-312d-6543-0c8ccfea8c2b","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"69e5f641dc40b6b8696972c6|c08c7a8e-a65b-312d-6543-0c8ccfea8c2b","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1776683687889},"e-15":{"id":"e-15","name":"","animationType":"preset","eventTypeId":"DROPDOWN_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-3","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-16"}},"mediaQueries":["main"],"target":{"id":"0488fe4a-d746-8441-f901-eca5054ada74","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"0488fe4a-d746-8441-f901-eca5054ada74","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1776683700770},"e-16":{"id":"e-16","name":"","animationType":"preset","eventTypeId":"DROPDOWN_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-4","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-15"}},"mediaQueries":["main"],"target":{"id":"0488fe4a-d746-8441-f901-eca5054ada74","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"0488fe4a-d746-8441-f901-eca5054ada74","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1776683700770},"e-17":{"id":"e-17","name":"","animationType":"preset","eventTypeId":"DROPDOWN_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-5","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-18"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"0488fe4a-d746-8441-f901-eca5054ada74","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"0488fe4a-d746-8441-f901-eca5054ada74","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1776683700770},"e-18":{"id":"e-18","name":"","animationType":"preset","eventTypeId":"DROPDOWN_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-6","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-17"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"0488fe4a-d746-8441-f901-eca5054ada74","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"0488fe4a-d746-8441-f901-eca5054ada74","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1776683700770},"e-19":{"id":"e-19","name":"","animationType":"preset","eventTypeId":"DROPDOWN_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-3","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-20"}},"mediaQueries":["main"],"target":{"id":"0488fe4a-d746-8441-f901-eca5054ada92","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"0488fe4a-d746-8441-f901-eca5054ada92","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1776683700770},"e-20":{"id":"e-20","name":"","animationType":"preset","eventTypeId":"DROPDOWN_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-4","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-19"}},"mediaQueries":["main"],"target":{"id":"0488fe4a-d746-8441-f901-eca5054ada92","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"0488fe4a-d746-8441-f901-eca5054ada92","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1776683700770},"e-21":{"id":"e-21","name":"","animationType":"preset","eventTypeId":"DROPDOWN_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-5","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-22"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"0488fe4a-d746-8441-f901-eca5054ada92","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"0488fe4a-d746-8441-f901-eca5054ada92","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1776683700770},"e-22":{"id":"e-22","name":"","animationType":"preset","eventTypeId":"DROPDOWN_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-6","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-21"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"0488fe4a-d746-8441-f901-eca5054ada92","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"0488fe4a-d746-8441-f901-eca5054ada92","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1776683700770}},"actionLists":{"a":{"id":"a","title":"Navbar 2 menu [Open]","actionItemGroups":[{"actionItems":[{"id":"a-n","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"inOutQuint","duration":400,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon2_line-top","selectorGuids":["456a2be0-a4be-58de-b977-e27467885e66"]},"yValue":8,"xUnit":"PX","yUnit":"px","zUnit":"PX"}},{"id":"a-n-2","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"inOutQuint","duration":400,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon2_line-bottom","selectorGuids":["456a2be0-a4be-58de-b977-e27467885e62"]},"yValue":-8,"xUnit":"PX","yUnit":"px","zUnit":"PX"}},{"id":"a-n-3","actionTypeId":"TRANSFORM_ROTATE","config":{"delay":0,"easing":"inOutQuint","duration":400,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon2_line-bottom","selectorGuids":["456a2be0-a4be-58de-b977-e27467885e62"]},"zValue":-45,"xUnit":"DEG","yUnit":"DEG","zUnit":"deg"}},{"id":"a-n-4","actionTypeId":"TRANSFORM_ROTATE","config":{"delay":0,"easing":"inOutQuint","duration":400,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon2_line-top","selectorGuids":["456a2be0-a4be-58de-b977-e27467885e66"]},"zValue":45,"xUnit":"DEG","yUnit":"DEG","zUnit":"deg"}},{"id":"a-n-5","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"inOutQuint","duration":400,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon2_line-middle","selectorGuids":["456a2be0-a4be-58de-b977-e27467885e70"]},"value":0,"unit":""}}]}],"useFirstGroupAsInitialState":false,"createdOn":1626225663494},"a-2":{"id":"a-2","title":"Navbar 2 menu [Close]","actionItemGroups":[{"actionItems":[{"id":"a-2-n","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"inOutQuint","duration":400,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon2_line-top","selectorGuids":["456a2be0-a4be-58de-b977-e27467885e66"]},"yValue":0,"xUnit":"PX","yUnit":"px","zUnit":"PX"}},{"id":"a-2-n-2","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"inOutQuint","duration":400,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon2_line-bottom","selectorGuids":["456a2be0-a4be-58de-b977-e27467885e62"]},"yValue":0,"xUnit":"PX","yUnit":"px","zUnit":"PX"}},{"id":"a-2-n-3","actionTypeId":"TRANSFORM_ROTATE","config":{"delay":0,"easing":"inOutQuint","duration":400,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon2_line-bottom","selectorGuids":["456a2be0-a4be-58de-b977-e27467885e62"]},"zValue":0,"xUnit":"DEG","yUnit":"DEG","zUnit":"deg"}},{"id":"a-2-n-4","actionTypeId":"TRANSFORM_ROTATE","config":{"delay":0,"easing":"inOutQuint","duration":400,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon2_line-top","selectorGuids":["456a2be0-a4be-58de-b977-e27467885e66"]},"zValue":0,"xUnit":"DEG","yUnit":"DEG","zUnit":"deg"}},{"id":"a-2-n-5","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"inOutQuint","duration":400,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon2_line-middle","selectorGuids":["456a2be0-a4be-58de-b977-e27467885e70"]},"value":1,"unit":""}}]}],"useFirstGroupAsInitialState":false,"createdOn":1626226496146},"a-3":{"id":"a-3","title":"Navbar 2 dropdown [Open] [Desktop]","actionItemGroups":[{"actionItems":[{"id":"a-3-n","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"","duration":500,"target":{"useEventTarget":"CHILDREN","selector":".navbar2_dropdown-list","selectorGuids":["456a2be0-a4be-58de-b977-e27467885e64"]},"yValue":3,"xUnit":"PX","yUnit":"rem","zUnit":"PX"}},{"id":"a-3-n-2","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"","duration":500,"target":{"useEventTarget":"CHILDREN","selector":".navbar2_dropdown-list","selectorGuids":["456a2be0-a4be-58de-b977-e27467885e64"]},"value":0,"unit":""}}]},{"actionItems":[{"id":"a-3-n-3","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"ease","duration":300,"target":{"useEventTarget":"CHILDREN","selector":".navbar2_dropdown-list","selectorGuids":["456a2be0-a4be-58de-b977-e27467885e64"]},"yValue":0,"xUnit":"PX","yUnit":"rem","zUnit":"PX"}},{"id":"a-3-n-4","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"ease","duration":200,"target":{"useEventTarget":"CHILDREN","selector":".navbar2_dropdown-list","selectorGuids":["456a2be0-a4be-58de-b977-e27467885e64"]},"value":1,"unit":""}},{"id":"a-3-n-5","actionTypeId":"TRANSFORM_ROTATE","config":{"delay":0,"easing":"ease","duration":300,"target":{"useEventTarget":"CHILDREN","selector":".dropdown-chevron","selectorGuids":["456a2be0-a4be-58de-b977-e27467885e67"]},"zValue":180,"xUnit":"DEG","yUnit":"DEG","zUnit":"deg"}}]}],"useFirstGroupAsInitialState":true,"createdOn":1626241970095},"a-4":{"id":"a-4","title":"Navbar 2 dropdown [Close] [Desktop]","actionItemGroups":[{"actionItems":[{"id":"a-4-n","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"ease","duration":200,"target":{"useEventTarget":"CHILDREN","selector":".navbar2_dropdown-list","selectorGuids":["456a2be0-a4be-58de-b977-e27467885e64"]},"value":0,"unit":""}},{"id":"a-4-n-2","actionTypeId":"TRANSFORM_ROTATE","config":{"delay":0,"easing":"ease","duration":300,"target":{"useEventTarget":"CHILDREN","selector":".dropdown-chevron","selectorGuids":["456a2be0-a4be-58de-b977-e27467885e67"]},"zValue":0,"xUnit":"DEG","yUnit":"DEG","zUnit":"deg"}}]},{"actionItems":[{"id":"a-4-n-3","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"ease","duration":0,"target":{"useEventTarget":"CHILDREN","selector":".navbar2_dropdown-list","selectorGuids":["456a2be0-a4be-58de-b977-e27467885e64"]},"yValue":4,"xUnit":"PX","yUnit":"rem","zUnit":"PX"}}]}],"useFirstGroupAsInitialState":false,"createdOn":1626241970095},"a-5":{"id":"a-5","title":"Navbar 2 dropdown [Open] [Tablet]","actionItemGroups":[{"actionItems":[{"id":"a-5-n","actionTypeId":"STYLE_SIZE","config":{"delay":0,"easing":"","duration":500,"target":{"useEventTarget":"CHILDREN","selector":".navbar2_dropdown-list","selectorGuids":["456a2be0-a4be-58de-b977-e27467885e64"]},"heightValue":0,"widthUnit":"px","heightUnit":"px","locked":false}}]},{"actionItems":[{"id":"a-5-n-2","actionTypeId":"STYLE_SIZE","config":{"delay":0,"easing":"ease","duration":300,"target":{"useEventTarget":"CHILDREN","selector":".navbar2_dropdown-list","selectorGuids":["456a2be0-a4be-58de-b977-e27467885e64"]},"widthUnit":"PX","heightUnit":"AUTO","locked":false}},{"id":"a-5-n-3","actionTypeId":"TRANSFORM_ROTATE","config":{"delay":0,"easing":"ease","duration":300,"target":{"useEventTarget":"CHILDREN","selector":".dropdown-chevron","selectorGuids":["456a2be0-a4be-58de-b977-e27467885e67"]},"zValue":180,"xUnit":"DEG","yUnit":"DEG","zUnit":"deg"}}]}],"useFirstGroupAsInitialState":true,"createdOn":1626241970095},"a-6":{"id":"a-6","title":"Navbar 2 dropdown [Close] [Tablet]","actionItemGroups":[{"actionItems":[{"id":"a-6-n","actionTypeId":"STYLE_SIZE","config":{"delay":0,"easing":"ease","duration":200,"target":{"useEventTarget":"CHILDREN","selector":".navbar2_dropdown-list","selectorGuids":["456a2be0-a4be-58de-b977-e27467885e64"]},"heightValue":0,"widthUnit":"PX","heightUnit":"px","locked":false}},{"id":"a-6-n-2","actionTypeId":"TRANSFORM_ROTATE","config":{"delay":0,"easing":"ease","duration":300,"target":{"useEventTarget":"CHILDREN","selector":".dropdown-chevron","selectorGuids":["456a2be0-a4be-58de-b977-e27467885e67"]},"zValue":0,"xUnit":"DEG","yUnit":"DEG","zUnit":"deg"}}]}],"useFirstGroupAsInitialState":false,"createdOn":1626241970095}},"site":{"mediaQueries":[{"key":"main","min":992,"max":10000},{"key":"medium","min":768,"max":991},{"key":"small","min":480,"max":767},{"key":"tiny","min":0,"max":479}]}}'
);

export function NavBar({}) {
  _interactions.useInteractions(_interactionsData);

  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <NavbarWrapper
        className="navbar_component"
        config={{
          easing: "ease",
          easing2: "ease",
          duration: 400,
          docHeight: false,
          noScroll: false,
          animation: "default",
          collapse: "medium",
        }}
        data-animation="default"
        data-collapse="medium"
        data-duration="400"
        data-w-id="0488fe4a-d746-8441-f901-eca5054ada5e"
        fs-scrolldisable-element="smart-nav"
        tag="div"
      >
        <Block className="navbar_announcement_bar" tag="div">
          <Block
            className="navbar_variant_selector"
            id="w-node-_0488fe4a-d746-8441-f901-eca5054ada60-054ada5e"
            tag="div"
          >
            <NotSupported _atom="Locales Wrapper" />
            <Block className="season-toggle" tag="div">
              <Link
                aria-label="Sommer anzeigen"
                block="inline"
                button={false}
                className="season-toggle_item"
                data-season="sommer"
                options={{
                  href: "https://tannerhof-6aada6.webflow.io/sommer",
                }}
              >
                <HtmlEmbed
                  className="icon-embed-custom"
                  content=""
                  value="%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%25%22%20height%3D%22100%25%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20aria-hidden%3D%22true%22%20preserveAspectRatio%3D%22xMidYMid%20meet%22%20role%3D%22img%22%3E%0A%20%20%3Ccircle%20cx%3D%2212%22%20cy%3D%2212%22%20r%3D%224%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M12%202v2M12%2020v2M4.93%204.93l1.41%201.41M17.66%2017.66l1.41%201.41M2%2012h2M20%2012h2M6.34%2017.66l-1.41%201.41M19.07%204.93l-1.41%201.41%22%2F%3E%0A%3C%2Fsvg%3E"
                />
              </Link>
              <Block
                aria-label="Saison wechseln"
                className="season-toggle_track"
                role="button"
                tabIndex="0"
                tag="div"
              >
                <Block className="season-toggle_indicator" tag="div" />
              </Block>
              <Link
                aria-label="Winter anzeigen"
                block="inline"
                button={false}
                className="season-toggle_item"
                data-season="winter"
                options={{
                  href: "https://tannerhof-6aada6.webflow.io/winter",
                }}
              >
                <HtmlEmbed
                  className="icon-embed-custom"
                  content=""
                  value="%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%25%22%20height%3D%22100%25%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20aria-hidden%3D%22true%22%20preserveAspectRatio%3D%22xMidYMid%20meet%22%20role%3D%22img%22%3E%0A%20%20%3Cpath%20d%3D%22M2%2012h20M12%202v20M20%2016l-4-4%204-4M4%208l4%204-4%204M16%204l-4%204-4-4M8%2020l4-4%204%204%22%2F%3E%0A%3C%2Fsvg%3E"
                />
              </Link>
            </Block>
          </Block>
          <Block
            className="navbar_logo_wrapper"
            id="w-node-_0488fe4a-d746-8441-f901-eca5054ada63-054ada5e"
            tag="div"
          >
            <NavbarBrand
              className="navbar_logo-link"
              id="w-node-_0488fe4a-d746-8441-f901-eca5054ada64-054ada5e"
              options={{
                href: "https://tannerhof-6aada6.webflow.io/",
              }}
            >
              <Image
                alt=""
                className="navbar2_logo"
                height="Auto"
                loading="lazy"
                src="https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e6068e6ad40df07fc1e909_Tannerhof-Logoword-Black.svg"
                width="220"
              />
            </NavbarBrand>
          </Block>
          <Block
            className="navbar2_button-wrapper"
            id="w-node-_0488fe4a-d746-8441-f901-eca5054ada66-054ada5e"
            tag="div"
          >
            <Block className="navbar_button-wrapper-desktop" tag="div">
              <Link
                block=""
                button={true}
                className="button is-secondary is-small"
                id="w-node-_0488fe4a-d746-8441-f901-eca5054ada68-054ada5e"
                options={{
                  href: "#",
                }}
              >
                {"Anfragen"}
              </Link>
              <Link
                block=""
                button={true}
                className="button is-small"
                options={{
                  href: "#",
                }}
              >
                {"Buchen"}
              </Link>
            </Block>
            <NavbarButton className="navbar2_menu-button" tag="div">
              <Block className="menu-icon" tag="div">
                <Block className="menu-icon2_line-top" tag="div" />
                <Block className="menu-icon2_line-middle" tag="div">
                  <Block className="menu-icon2_line-middle-inner" tag="div" />
                </Block>
                <Block className="menu-icon2_line-bottom" tag="div" />
              </Block>
            </NavbarButton>
          </Block>
        </Block>
        <Block className="navbar_divider" tag="div" />
        <Block className="navbar_utility_bar" tag="div">
          <NavbarMenu
            className="navbar_menu"
            id="w-node-_0488fe4a-d746-8441-f901-eca5054ada73-054ada5e"
            role="navigation"
            tag="nav"
          >
            <Block className="season-toggle is-mobile" tag="div">
              <Link
                aria-label="Sommer anzeigen"
                block="inline"
                button={false}
                className="season-toggle_item"
                data-season="sommer"
                options={{
                  href: "https://tannerhof-6aada6.webflow.io/sommer",
                }}
              >
                <HtmlEmbed
                  className="icon-embed-custom"
                  content=""
                  value="%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%25%22%20height%3D%22100%25%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20aria-hidden%3D%22true%22%20preserveAspectRatio%3D%22xMidYMid%20meet%22%20role%3D%22img%22%3E%0A%20%20%3Ccircle%20cx%3D%2212%22%20cy%3D%2212%22%20r%3D%224%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M12%202v2M12%2020v2M4.93%204.93l1.41%201.41M17.66%2017.66l1.41%201.41M2%2012h2M20%2012h2M6.34%2017.66l-1.41%201.41M19.07%204.93l-1.41%201.41%22%2F%3E%0A%3C%2Fsvg%3E"
                />
              </Link>
              <Block
                aria-label="Saison wechseln"
                className="season-toggle_track"
                role="button"
                tabIndex="0"
                tag="div"
              >
                <Block className="season-toggle_indicator" tag="div" />
              </Block>
              <Link
                aria-label="Winter anzeigen"
                block="inline"
                button={false}
                className="season-toggle_item"
                data-season="winter"
                options={{
                  href: "https://tannerhof-6aada6.webflow.io/winter",
                }}
              >
                <HtmlEmbed
                  className="icon-embed-custom"
                  content=""
                  value="%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%25%22%20height%3D%22100%25%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20aria-hidden%3D%22true%22%20preserveAspectRatio%3D%22xMidYMid%20meet%22%20role%3D%22img%22%3E%0A%20%20%3Cpath%20d%3D%22M2%2012h20M12%202v20M20%2016l-4-4%204-4M4%208l4%204-4%204M16%204l-4%204-4-4M8%2020l4-4%204%204%22%2F%3E%0A%3C%2Fsvg%3E"
                />
              </Link>
            </Block>
            <DropdownWrapper
              className="navbar_menu-dropdown"
              data-w-id="0488fe4a-d746-8441-f901-eca5054ada74"
              delay="200"
              hover={true}
              tag="div"
            >
              <DropdownToggle className="navbar_dropdwn-toggle" tag="div">
                <Block tag="div">{"Tannerhof"}</Block>
                <HtmlEmbed
                  className="dropdown-chevron"
                  content=""
                  value="%3Csvg%20width%3D%22%20100%25%22%20height%3D%22%20100%25%22%20viewBox%3D%220%200%2016%2016%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%0A%3Cpath%20fill-rule%3D%22evenodd%22%20clip-rule%3D%22evenodd%22%20d%3D%22M2.55806%206.29544C2.46043%206.19781%202.46043%206.03952%202.55806%205.94189L3.44195%205.058C3.53958%204.96037%203.69787%204.96037%203.7955%205.058L8.00001%209.26251L12.2045%205.058C12.3021%204.96037%2012.4604%204.96037%2012.5581%205.058L13.4419%205.94189C13.5396%206.03952%2013.5396%206.19781%2013.4419%206.29544L8.17678%2011.5606C8.07915%2011.6582%207.92086%2011.6582%207.82323%2011.5606L2.55806%206.29544Z%22%20fill%3D%22currentColor%22%2F%3E%0A%3C%2Fsvg%3E"
                />
              </DropdownToggle>
              <DropdownList className="navbar2_dropdown-list" tag="nav">
                <DropdownLink
                  className="navbar_dropdown-link"
                  options={{
                    href: "https://tannerhof-6aada6.webflow.io/philosophie",
                  }}
                >
                  {"Philosophie"}
                </DropdownLink>
                <DropdownLink
                  className="navbar_dropdown-link"
                  options={{
                    href: "https://tannerhof-6aada6.webflow.io/sommer/outdoor-aktivitaten",
                  }}
                >
                  {"Outdoor Aktivitäten"}
                </DropdownLink>
                <DropdownLink
                  className="navbar_dropdown-link"
                  options={{
                    href: "https://tannerhof-6aada6.webflow.io/geschichte",
                  }}
                >
                  {"Geschichte"}
                </DropdownLink>
                <DropdownLink
                  className="navbar_dropdown-link"
                  options={{
                    href: "https://tannerhof-6aada6.webflow.io/architektur",
                  }}
                >
                  {"Architektur"}
                </DropdownLink>
                <DropdownLink
                  className="navbar_dropdown-link"
                  options={{
                    href: "https://tannerhof-6aada6.webflow.io/nachhaltigkeit",
                  }}
                >
                  {"Nachhaltigkeit"}
                </DropdownLink>
                <DropdownLink
                  className="navbar_dropdown-link"
                  options={{
                    href: "#",
                  }}
                >
                  {"Karriere"}
                </DropdownLink>
              </DropdownList>
            </DropdownWrapper>
            <NavbarLink
              className="navbar_link"
              options={{
                href: "https://tannerhof-6aada6.webflow.io/zimmer",
              }}
            >
              {"Zimmer"}
            </NavbarLink>
            <NavbarLink
              className="navbar_link"
              options={{
                href: "https://tannerhof-6aada6.webflow.io/kulinarik",
              }}
            >
              {"Kulinarik"}
            </NavbarLink>
            <NavbarLink
              className="navbar_link"
              options={{
                href: "https://tannerhof-6aada6.webflow.io/sommer/wellness-spa",
              }}
            >
              {"Wellness &Spa"}
            </NavbarLink>
            <NavbarLink
              className="navbar_link"
              options={{
                href: "https://tannerhof-6aada6.webflow.io/health",
              }}
            >
              {"Health"}
            </NavbarLink>
            <NavbarLink
              className="navbar_link"
              options={{
                href: "https://tannerhof-6aada6.webflow.io/heilfasten-low-carb",
              }}
            >
              {"Heilfasten &Low Carb"}
            </NavbarLink>
            <NavbarLink
              className="navbar_link"
              options={{
                href: "https://tannerhof-6aada6.webflow.io/kultur-und-events",
              }}
            >
              {"Kultur &Events"}
            </NavbarLink>
            <DropdownWrapper
              className="navbar_menu-dropdown"
              data-w-id="0488fe4a-d746-8441-f901-eca5054ada92"
              delay="200"
              hover={true}
              tag="div"
            >
              <DropdownToggle className="navbar_dropdwn-toggle" tag="div">
                <Block tag="div">{"Mehr"}</Block>
                <HtmlEmbed
                  className="dropdown-chevron"
                  content=""
                  value="%3Csvg%20width%3D%22%20100%25%22%20height%3D%22%20100%25%22%20viewBox%3D%220%200%2016%2016%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%0A%3Cpath%20fill-rule%3D%22evenodd%22%20clip-rule%3D%22evenodd%22%20d%3D%22M2.55806%206.29544C2.46043%206.19781%202.46043%206.03952%202.55806%205.94189L3.44195%205.058C3.53958%204.96037%203.69787%204.96037%203.7955%205.058L8.00001%209.26251L12.2045%205.058C12.3021%204.96037%2012.4604%204.96037%2012.5581%205.058L13.4419%205.94189C13.5396%206.03952%2013.5396%206.19781%2013.4419%206.29544L8.17678%2011.5606C8.07915%2011.6582%207.92086%2011.6582%207.82323%2011.5606L2.55806%206.29544Z%22%20fill%3D%22currentColor%22%2F%3E%0A%3C%2Fsvg%3E"
                />
              </DropdownToggle>
              <DropdownList className="navbar2_dropdown-list" tag="nav">
                <DropdownLink
                  className="navbar_dropdown-link"
                  options={{
                    href: "https://tannerhof-6aada6.webflow.io/mehr/anfahrt",
                  }}
                >
                  {"Anfahrt"}
                </DropdownLink>
                <DropdownLink
                  className="navbar_dropdown-link"
                  options={{
                    href: "https://tannerhof-6aada6.webflow.io/mehr/kontakt",
                  }}
                >
                  {"Kontakt"}
                </DropdownLink>
                <DropdownLink
                  className="navbar_dropdown-link"
                  options={{
                    href: "https://tannerhof-6aada6.webflow.io/restaurant-pool",
                  }}
                >
                  {"Restaurant Pool"}
                </DropdownLink>
                <DropdownLink
                  className="navbar_dropdown-link"
                  options={{
                    href: "#",
                  }}
                >
                  {"Magazin"}
                </DropdownLink>
                <DropdownLink
                  className="navbar_dropdown-link"
                  options={{
                    href: "https://tannerhof-6aada6.webflow.io/mehr/specials",
                  }}
                >
                  {"Specials"}
                </DropdownLink>
                <DropdownLink
                  className="navbar_dropdown-link"
                  options={{
                    href: "#",
                  }}
                >
                  {"Gutscheine"}
                </DropdownLink>
                <DropdownLink
                  className="navbar_dropdown-link"
                  options={{
                    href: "https://tannerhof-6aada6.webflow.io/mehr/faq",
                  }}
                >
                  {"FAQ"}
                </DropdownLink>
              </DropdownList>
            </DropdownWrapper>
          </NavbarMenu>
        </Block>
      </NavbarWrapper>
    </div>
  );
}
