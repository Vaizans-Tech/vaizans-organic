import prisma, { parseId } from "@/lib/prisma";

// Gives each product page its own title, description and share image
export async function generateMetadata({ params }) {
  const { id } = await params;
  const productId = parseId(id);
  if (!productId) return { title: "প্রোডাক্ট পাওয়া যায়নি" };

  try {
    const product = await prisma.product.findUnique({
      where: { id: productId },
      select: {
        name: true,
        description: true,
        image: true,
        mainPrice: true,
        discountPrice: true,
      },
    });
    if (!product) return { title: "প্রোডাক্ট পাওয়া যায়নি" };

    const price = product.discountPrice || product.mainPrice;
    const description = `${product.description} — দাম ৳${price}। সারা দেশে ক্যাশ অন ডেলিভারি।`;

    return {
      title: product.name,
      description,
      openGraph: {
        title: product.name,
        description,
        images: product.image ? [{ url: product.image, alt: product.name }] : [],
      },
    };
  } catch (error) {
    console.error("Product metadata error:", error);
    return {};
  }
}

export default function ProductLayout({ children }) {
  return children;
}
