import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { ImagePlus, X } from "lucide-react";
import { createPost } from "../services/postService";
import Button from "../components/Button.jsx";
import Input from "../components/Input.jsx";
import { ACCEPTED_IMAGE_TYPES, MAX_IMAGE_SIZE_MB } from "../utils/constants";

export default function CreatePost() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: { caption: "" },
  });

  const imageFile = watch("image");

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      toast.error("Please choose a JPG, PNG, WEBP, or GIF image.");
      return;
    }
    if (file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
      toast.error(`Image must be under ${MAX_IMAGE_SIZE_MB}MB.`);
      return;
    }

    setValue("image", file, { shouldValidate: true });
    setPreview(URL.createObjectURL(file));
  }

  function clearImage() {
    setValue("image", null);
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function onSubmit(formValues) {
    if (!formValues.image) {
      toast.error("An image is required to develop this frame.");
      return;
    }

    setIsSubmitting(true);
    try {
      await createPost({ image: formValues.image, caption: formValues.caption });
      toast.success("Post developed successfully.");
      navigate("/");
    } catch {
      // Global error toast is already shown by the axios interceptor.
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-lg">
      <p className="font-mono text-xs uppercase tracking-widest text-amber-dark dark:text-amber">
        New exposure
      </p>
      <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight">
        Develop a post
      </h1>
      <p className="mt-2 text-sm text-mist">
        Upload an image and give it a caption. It'll show up on the contact
        sheet right away.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 flex flex-col gap-6">
        {/* Image dropzone / preview */}
        <div>
          <span className="mb-1.5 block text-sm font-medium">Image</span>
          {preview ? (
            <div className="relative overflow-hidden rounded-2xl border border-charcoal/10 dark:border-paper/10">
              <img src={preview} alt="Selected preview" className="aspect-[4/5] w-full object-cover" />
              <button
                type="button"
                onClick={clearImage}
                aria-label="Remove image"
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-ink/70 text-paper backdrop-blur transition-transform hover:scale-105"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <label
              htmlFor="image-upload"
              className="flex aspect-[4/5] w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-charcoal/20 text-mist transition-colors hover:border-amber hover:text-amber-dark dark:border-paper/20 dark:hover:text-amber"
            >
              <ImagePlus className="h-8 w-8" aria-hidden="true" />
              <span className="text-sm font-medium">Click to choose a photo</span>
              <span className="font-mono text-xs">
                JPG, PNG, WEBP, GIF — up to {MAX_IMAGE_SIZE_MB}MB
              </span>
            </label>
          )}
          <input
            id="image-upload"
            ref={fileInputRef}
            type="file"
            accept={ACCEPTED_IMAGE_TYPES.join(",")}
            onChange={handleFileChange}
            className="sr-only"
          />
          {!imageFile && errors.image && (
            <p className="mt-1.5 text-xs text-safelight">{errors.image.message}</p>
          )}
        </div>

        <Input
          id="caption"
          label="Caption"
          placeholder="What's the story behind this frame?"
          error={errors.caption?.message}
          {...register("caption", {
            maxLength: { value: 280, message: "Keep captions under 280 characters." },
          })}
        />

        <div className="flex items-center gap-3">
          <Button type="submit" isLoading={isSubmitting} className="flex-1">
            {isSubmitting ? "Developing…" : "Develop post"}
          </Button>
          <Button type="button" variant="secondary" onClick={() => navigate("/")}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
