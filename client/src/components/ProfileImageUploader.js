import { useState } from "react";
import { api } from "../api/api";
import { notifyError, notifySuccess } from "../utils/notify";

export default function ProfileImageUploader({ currentUrl, onUpdated }) {
  const [preview, setPreview] = useState(currentUrl || "");
  const [loading, setLoading] = useState(false);

  async function upload(file) {
    const form = new FormData();
    form.append("image", file);
    setLoading(true);
    try {
      const res = await api.patch("/profile/image", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      const newUrl = res.data?.imageUrl;
      if (newUrl) {
        setPreview(newUrl);
        localStorage.setItem("image", newUrl);
        onUpdated && onUpdated(newUrl);
        notifySuccess("Profile image updated");
      }
    } catch (e) {
      notifyError(e.response?.data?.error || "Upload failed");
    } finally {
      setLoading(false);
    }
  }

  function onChange(e) {
    const f = e.target.files?.[0];
    if (!f) return;
    setPreview(URL.createObjectURL(f));
    upload(f);
  }

  return (
    <div>
      <img src={preview || "https://via.placeholder.com/96"} alt="profile" width={96} height={96} style={{ borderRadius: 8, objectFit: "cover" }} />
      <div style={{ marginTop: 8 }}>
        <input type="file" accept="image/*" onChange={onChange} disabled={loading} />
      </div>
    </div>
  );
}
