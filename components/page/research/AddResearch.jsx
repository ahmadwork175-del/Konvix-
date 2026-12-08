"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import Button from "@/components/common/Button";
import Modal from "@/components/common/Modal";
import TagsInput from "@/components/common/TagsInput";
import { addResearch } from "@/store/researchSlice";
import { slugify } from "@/lib/slugify";

const inputClass =
  "rounded-md border border-secondary/40 px-3 py-2 text-sm outline-none focus:border-primary";

export default function AddResearch() {
  const dispatch = useDispatch();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [tags, setTags] = useState([]);

  const handleCreate = (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    dispatch(addResearch({ title: trimmed, tags }));
    setOpen(false);
    setTitle("");
    setTags([]);
    router.push(`/report/${slugify(trimmed)}`);
  };

  return (
    <>
      <Button onClick={() => setOpen(true)}>Add New Research</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="New Research">
        <form onSubmit={handleCreate} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1 text-sm text-primary">
            Name
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Research title"
              className={inputClass}
              autoFocus
            />
          </label>
          <div className="flex flex-col gap-1 text-sm text-primary">
            Tags
            <TagsInput
              value={tags}
              onChange={setTags}
              placeholder="Type a tag and press Enter"
            />
          </div>
          <div className="flex justify-end">
            <Button type="submit">Create</Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
