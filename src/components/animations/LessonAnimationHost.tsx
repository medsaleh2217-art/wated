import React from 'react';
import {
  HtmlBrowserParserSim,
  HtmlTagAnatomySim,
  HtmlHeadingsSim,
  HtmlMediaSim,
  HtmlListsTablesSim,
  HtmlFormsSim,
  HtmlSemanticSim
} from './html/HtmlSimulators';

import {
  CssSelectorsSim,
  CssBoxModelSim,
  CssColorsTypographySim,
  CssFlexboxSim,
  CssGridSim,
  CssPositioningSim,
  CssTransitionsSim,
  CssResponsiveSim
} from './css/CssSimulators';

import {
  JsVariablesSim,
  JsConditionsSim,
  JsFunctionsSim,
  JsArraysObjectsSim,
  JsLoopsSim,
  JsDomManipulationSim,
  JsEventsSim,
  JsAsyncSim
} from './js/JsSimulators';

interface Props {
  animationType: string;
}

export const LessonAnimationHost: React.FC<Props> = ({ animationType }) => {
  switch (animationType) {
    // HTML Simulators
    case 'html-browser-parser':
      return <HtmlBrowserParserSim />;
    case 'html-tag-anatomy':
      return <HtmlTagAnatomySim />;
    case 'html-headings':
      return <HtmlHeadingsSim />;
    case 'html-media':
      return <HtmlMediaSim />;
    case 'html-lists-tables':
      return <HtmlListsTablesSim />;
    case 'html-forms':
      return <HtmlFormsSim />;
    case 'html-semantic':
      return <HtmlSemanticSim />;

    // CSS Simulators
    case 'css-selectors':
      return <CssSelectorsSim />;
    case 'css-box-model':
      return <CssBoxModelSim />;
    case 'css-colors-typography':
      return <CssColorsTypographySim />;
    case 'css-flexbox':
      return <CssFlexboxSim />;
    case 'css-grid':
      return <CssGridSim />;
    case 'css-positioning':
      return <CssPositioningSim />;
    case 'css-transitions':
      return <CssTransitionsSim />;
    case 'css-responsive':
      return <CssResponsiveSim />;

    // JavaScript Simulators
    case 'js-variables':
      return <JsVariablesSim />;
    case 'js-conditions':
      return <JsConditionsSim />;
    case 'js-functions':
      return <JsFunctionsSim />;
    case 'js-arrays-objects':
      return <JsArraysObjectsSim />;
    case 'js-loops':
      return <JsLoopsSim />;
    case 'js-dom-manipulation':
      return <JsDomManipulationSim />;
    case 'js-events':
      return <JsEventsSim />;
    case 'js-async':
      return <JsAsyncSim />;

    default:
      return (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center text-slate-400">
          محاكي تفاعلي قيد التحميل...
        </div>
      );
  }
};
