import React, {useState} from "react";
import Fuse from "fuse.js";
import products from "../data/products";

export default function SearchBar({onResults}) {
  const [q,setQ] = useState("");
  const fuse = new Fuse(products, { keys: ["name"], threshold: 0.35 });
  const handle = (e) => {
    const v = e.target.value; setQ(v);
    if(!v.trim()) { if(onResults) onResults(products); return; }
    const res = fuse.search(v).map(r=>r.item);
    if(onResults) onResults(res);
  };
  return (
    <div className="mb-3">
      <input value={q} onChange={handle} placeholder="Search products..." className="form-control" />
    </div>
  );
}
