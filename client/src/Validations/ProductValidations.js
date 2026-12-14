import * as yup from "yup";
export const productSchemaValidation = yup.object().shape(
    {
    name:yup.string().trim().min(2,"At least 2 characters").required("Name is required"),
    description:yup.string().max(300,"At most 300 characters"),
    price:yup.number().typeError("Price must be a number").moreThan(0,"Price must be greater than 0"),
    discount:yup.number().typeError("Discount must be a number").min(0,"Min 0").max(100,"Max 100"),
    quantity:yup.number().typeError("Quantity must be a number").integer("Whole number only").min(0,"Min 0"),
    category:yup.string(),
    condition:yup.string(),
    featured:yup.boolean(),
    releaseDate:yup.string().required("Release date is required"),
});
