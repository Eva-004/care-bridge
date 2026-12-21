
"use client";

import { useState } from "react";
import { AlertDialog, Button } from "@heroui/react";
import { TrashBin } from "@gravity-ui/icons";
import { toast } from "react-toastify";

interface Category {
  _id: string;
  name: string;
  description: string;
}

interface DeleteCategoryModalProps {
  category: Category;
  onSuccess: () => void;
}

const DeleteCategoryModal = ({
  category,
  onSuccess,
}: DeleteCategoryModalProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/helpCategories/${category._id}`,
        {
          method: "DELETE",
        }
      );

      if (!res.ok) {
        throw new Error("Failed to delete category");
      }

      toast.success("Category deleted successfully");

      setIsOpen(false);
      onSuccess();
    } catch (error) {
      console.error("Failed to delete category:", error);
      toast.error("Failed to delete category");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button
        isIconOnly
        size="sm"
        className="bg-white"
        aria-label="Delete category"
        onPress={() => setIsOpen(true)}
      >
        <TrashBin className="size-4 text-red-500" />
      </Button>

      <AlertDialog isOpen={isOpen} onOpenChange={setIsOpen}>
        <AlertDialog.Backdrop>
          <AlertDialog.Container>
            <AlertDialog.Dialog className="sm:max-w-[400px]">
              <AlertDialog.CloseTrigger />

              <AlertDialog.Header>
                <AlertDialog.Icon status="danger" />
                <AlertDialog.Heading className="text-[#1D2D44]">
                  Delete Category?
                </AlertDialog.Heading>
              </AlertDialog.Header>

              <AlertDialog.Body>
                <p className="text-sm leading-6 text-gray-600">
                  Are you sure you want to permanently delete{" "}
                  <strong className="text-[#1D2D44]">
                    {category.name}
                  </strong>
                  ? This action cannot be undone.
                </p>
              </AlertDialog.Body>

              <AlertDialog.Footer>
                <Button
                  variant="outline"
                  onPress={() => setIsOpen(false)}
                >
                  Cancel
                </Button>

                <Button
                  variant="danger"
                  isDisabled={loading}
                  onPress={handleDelete}
                >
                  {loading ? "Deleting..." : "Delete Category"}
                </Button>
              </AlertDialog.Footer>
            </AlertDialog.Dialog>
          </AlertDialog.Container>
        </AlertDialog.Backdrop>
      </AlertDialog>
    </>
  );
};

export default DeleteCategoryModal;
