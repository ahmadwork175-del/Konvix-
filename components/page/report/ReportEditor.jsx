"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import RichTextEditor from "@/components/common/RichTextEditor";
import Button from "@/components/common/Button";
import Modal from "@/components/common/Modal";
import TagsInput from "@/components/common/TagsInput";
import {
  selectResearchById,
  updateBody,
  updateTitle,
  updateTags,
  setItemStatus,
} from "@/store/researchSlice";

const statusChoices = [
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
];

export default function ReportEditor({ id }) {
  const dispatch = useDispatch();
  const item = useSelector(selectResearchById(id));
  const [saveOpen, setSaveOpen] = useState(false);

  const chooseStatus = (status) => {
    dispatch(setItemStatus({ id, status }));
    setSaveOpen(false);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3">
        <label className="flex flex-col gap-1 text-sm text-secondary">
          Title
          <input
            type="text"
            value={item?.title ?? id}
            onChange={(e) => dispatch(updateTitle({ id, title: e.target.value }))}
            className="rounded-md border border-secondary/40 px-3 py-2 text-lg font-semibold text-primary outline-none focus:border-primary"
          />
        </label>
        <div className="flex flex-col gap-1 text-sm text-secondary">
          Tags
          <TagsInput
            value={item?.tags ?? []}
            onChange={(tags) => dispatch(updateTags({ id, tags }))}
            placeholder="Add a tag and press Enter"
          />
        </div>
      </div>

      <RichTextEditor
        content={item?.body ?? ""}
        onUpdate={(body) => dispatch(updateBody({ id, body }))}
      />

      <div className="flex justify-end">
        <Button onClick={() => setSaveOpen(true)}>Save</Button>
      </div>

      <Modal
        open={saveOpen}
        onClose={() => setSaveOpen(false)}
        title="Set research status"
      >
        <div className="flex flex-col gap-3">
          <p className="text-sm text-secondary">
            Choose a status for this research.
          </p>
          <div className="flex gap-3">
            {statusChoices.map((choice) => (
              <Button
                key={choice.value}
                variant={item?.status === choice.value ? "primary" : "secondary"}
                onClick={() => chooseStatus(choice.value)}
              >
                {choice.label}
              </Button>
            ))}
          </div>
        </div>
      </Modal>
    </div>
  );
}
