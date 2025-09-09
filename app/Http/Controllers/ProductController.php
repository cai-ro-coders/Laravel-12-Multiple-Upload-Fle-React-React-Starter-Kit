<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Product;
use Illuminate\Support\Str;

class ProductController extends Controller
{
    public function create()
    {
        return Inertia::render('admin/products/create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'string|required|max:255',
            'description' => 'string|nullable',
            'images' => 'nullable|array',
            'images.*' => 'image|max:2048',
        ]);

        //   Slug
        $slug = Str::slug($request->name);
        //   Image
        $images = [];
        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $image) {
                $images[] = $image->store('products/images', 'public');
            }
        }

        $new_product = [
            'name' => $request->name,
            'slug' => $slug,
            'description' => $request->description,
            'price' => $request->price,
            'images' => $images,
        ];

        $prod = Product::create($new_product);
        //dd($prod);
        return redirect()->route('dashboard.products.index')->with('success', 'Product created successfully!');
    }
}
