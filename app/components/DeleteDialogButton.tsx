import { Button } from "@/components/ui/button";
import SvgIconDelete from "@/public/icons/IconDelete";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
interface Props {
  onDeleteComment: () => void;
}
const DeleteDialogButton = ({ onDeleteComment }: Props) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="pinkText">
          <SvgIconDelete />
          Delete
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete comment</DialogTitle>
          <DialogDescription>
            {`Are you sure you want to delete this comment? This will remove the
            comment and can't be undone.`}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="greyFilled">
              NO, CANCEL
            </Button>
          </DialogClose>
          <Button type="button" variant="pinkFilled" onClick={onDeleteComment}>
            YES, DELETE
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteDialogButton;
