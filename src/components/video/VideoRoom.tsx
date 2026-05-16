import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

export function VideoZoom({
  src,
  className = "",
  controls = false,
  muted = false
}: {
  src: string;
  className?: string;
  controls?: boolean;
  muted? :boolean;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <video
          src={src}
          className={
            `h-10 w-10 rounded-lg object-cover border cursor-pointer ` +
            className
          }
          controls={controls}
          muted = {muted}
        />
      </DialogTrigger>

      <DialogContent className="p-0 max-w-3xl ">
        <video
          src={src}
          className="w-full h-auto rounded-lg max-h-96"
          controls
          autoPlay
        />
      </DialogContent>
    </Dialog>
  );
}
