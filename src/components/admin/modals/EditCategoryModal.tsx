
"use client";

import {
  Button,
  Input,
  Label,
  Modal,
  Surface,
  TextArea,
  TextField,
} from "@heroui/react";
import { Pencil } from "@gravity-ui/icons";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "react-toastify";

interface Category {
  _id: string;
  name: string;
  description: string;
}

interface EditCategoryModalProps {
  category: Category;
  onSuccess: () => void;
}

const EditCategoryModal = ({
  category,
  onSuccess,
}: EditCategoryModalProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState(category.name);
  const [description, setDescription] = useState(category.description || "");

  useEffect(() => {
    if (isOpen) {
      setName(category.name);
      setDescription(category.description || "");
    }
  }, [isOpen, category]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/helpCategories/${category._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            description,
          }),
        }
      );

      if (!res.ok) {
        throw new Error("Failed to update category");
      }

      toast.success("Category updated successfully");

      setIsOpen(false);
      onSuccess();
    } catch (error) {
      console.error(error);
      toast.error("Failed to update category");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
      <Modal.Trigger>
        <Button
          isIconOnly
          size="sm"
          className="bg-white"
          aria-label="Edit category"
        >
          <Pencil className="text-[#0F4C5C]" />
        </Button>
      </Modal.Trigger>

      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />

            <Modal.Header>
              <Modal.Heading className="text-[#1D2D44]">
                Edit Category
              </Modal.Heading>

              <p className="mt-1.5 text-sm leading-5 text-gray-500">
                Update category information.
              </p>
            </Modal.Header>

            <Modal.Body className="p-6">
              <Surface variant="default">
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5"
                >
                  <TextField isRequired className="w-full">
                    <Label>Category Name</Label>
                    <Input
                      name="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Education, Medicine, Food"
                      required
                    />
                  </TextField>

                  <TextField className="w-full">
                    <Label>Description</Label>
                    <TextArea
                      name="description"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Write a short description"
                      rows={3}
                    />
                  </TextField>

                  <Modal.Footer>
                    <Button
                      type="button"
                      variant="secondary"
                      onPress={() => setIsOpen(false)}
                    >
                      Cancel
                    </Button>

                    <Button
                      type="submit"
                      isDisabled={loading}
                      className="bg-[#0F4C5C] text-white hover:bg-[#0b3d4a]"
                    >
                      {loading ? "Updating..." : "Update Category"}
                    </Button>
                  </Modal.Footer>
                </form>
              </Surface>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
};

export default EditCategoryModal;
