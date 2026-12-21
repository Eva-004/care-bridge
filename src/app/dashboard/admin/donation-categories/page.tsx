
"use client";

import { useEffect, useState } from "react";
import { Button, Table } from "@heroui/react";
import CategoryModal from "@/components/admin/modals/CategoryModal";
import { getCategories } from "@/lib/fetchData";
import EditCategoryModal from "@/components/admin/modals/EditCategoryModal";
import DeleteCategoryModal from "@/components/admin/modals/DeleteCategoryModal";


interface Category {
  _id: string;
  name: string;
  description: string;
}


const DonationCategories = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const fetchCategories = async () => {
    const data = await getCategories();
    setCategories(data);
  };

  useEffect(() => {
    fetchCategories();
  }, []);
  console.log(categories);
  return (
    <div className="w-11/12 mx-auto py-4">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-[#1D2D44]">
            Donation Categories
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Manage categories for donation and help requests.
          </p>
        </div>

        <CategoryModal
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          onSuccess={fetchCategories}
        />
      </div>

      <Table>
        <Table.ScrollContainer>
          <Table.Content
            aria-label="Donation categories"
            className="min-w-[600px]"
          >
            <Table.Header>
              <Table.Column isRowHeader>Category Name</Table.Column>
              <Table.Column>Description</Table.Column>
              <Table.Column>Actions</Table.Column>
            </Table.Header>

            <Table.Body
              items={categories}
            >
              {(category) => (
                <Table.Row key={category._id}>
                  <Table.Cell>
                    <span className="font-medium text-[#0F4C5C]">
                      {category.name}
                    </span>
                  </Table.Cell>

                  <Table.Cell>
                    <span className="text-sm text-gray-600">
                      {category.description || "-"}
                    </span>
                  </Table.Cell>

                  <Table.Cell>
                    <div className="flex items-center gap-1">
                      <EditCategoryModal
                        category={category}
                        onSuccess={fetchCategories}
                      />

                      <DeleteCategoryModal
                        category={category}
                        onSuccess={fetchCategories}
                      />
                    </div>
                  </Table.Cell>
                </Table.Row>
              )}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </div>
  );
};

export default DonationCategories;
