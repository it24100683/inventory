cat > models/Product.js << 'EOF'
import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },

    // ✅ PRODUCT CATEGORY FIELD
    category: { type: String, required: true }

}, { timestamps: true });

export default mongoose.model("Product", productSchema);
EOF