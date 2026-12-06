"use client";

import type { ServiceItem } from "@/lib/cms-types";
import { useState } from "react";

const frames = ["catalog", "basket", "card", "route", "board", "nodes"];

export function ServiceLists({ service }: { service: ServiceItem }) {
  const [faq, setFaq] = useState(service.faq);
  const [workflow, setWorkflow] = useState(service.workflow);
  const [portfolio, setPortfolio] = useState(service.portfolio);

  return (
    <>
      <fieldset className="admin-repeat">
        <legend>Questions</legend>
        {faq.map((item, index) => (
          <div key={index} className="admin-repeat-stack">
            <input name="faqQuestion" defaultValue={item.question} placeholder="Question" />
            <textarea name="faqAnswer" defaultValue={item.answer} placeholder="Answer" rows={3} />
            <button type="button" onClick={() => setFaq(faq.filter((_, i) => i !== index))}>
              Remove
            </button>
          </div>
        ))}
        <button type="button" className="admin-add" onClick={() => setFaq([...faq, { question: "", answer: "" }])}>
          Add question
        </button>
      </fieldset>

      <fieldset className="admin-repeat">
        <legend>How we work</legend>
        {workflow.map((item, index) => (
          <div key={index} className="admin-repeat-stack">
            <div className="admin-grid-2">
              <input name="stepTitle" defaultValue={item.title} placeholder="Step title" />
              <input name="stepIcon" defaultValue={item.icon} placeholder="Icon: Plan, Design, Build, Prove, Launch" />
            </div>
            <textarea name="stepText" defaultValue={item.text} rows={2} />
            <button type="button" onClick={() => setWorkflow(workflow.filter((_, i) => i !== index))}>
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          className="admin-add"
          onClick={() => setWorkflow([...workflow, { title: "", text: "", icon: "Plan" }])}
        >
          Add step
        </button>
      </fieldset>

      <fieldset className="admin-repeat">
        <legend>Related work</legend>
        {portfolio.map((item, index) => (
          <div key={index} className="admin-repeat-stack">
            <div className="admin-grid-2">
              <input name="workName" defaultValue={item.name} placeholder="Name" />
              <input name="workField" defaultValue={item.field} placeholder="Field" />
            </div>
            <textarea name="workSummary" defaultValue={item.summary} rows={2} />
            <select name="workFrame" defaultValue={item.frame}>
              {frames.map((frame) => (
                <option key={frame} value={frame}>
                  {frame}
                </option>
              ))}
            </select>
            <button type="button" onClick={() => setPortfolio(portfolio.filter((_, i) => i !== index))}>
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          className="admin-add"
          onClick={() =>
            setPortfolio([...portfolio, { name: "", field: "", summary: "", frame: "catalog" }])
          }
        >
          Add project
        </button>
      </fieldset>
    </>
  );
}
