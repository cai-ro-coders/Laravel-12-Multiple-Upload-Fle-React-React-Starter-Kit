import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from "@/components/ui/textarea"
import { Head, router, useForm } from '@inertiajs/react';
import { CompactFileInput } from '@/components/ImageUploadInput';
import { useState } from 'react';
import { LoaderCircle } from 'lucide-react';
import InputError from '@/components/input-error';
import { CreateProductItem } from '@/types/products';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Create Product',
        href: '/dashboard/products/create',
    },
];

export default function Dashboard() {
    const [images, setImages] = useState<File[]>([]);
    const { data, setData, processing, errors, reset } = useForm<Required<CreateProductItem>>({
        name: '',
        slug: '',
        image: null,
        description: '',
        price: 0,
        images: null,
    });

    const handleSubmit: React.FormEventHandler = (e) => {
        e.preventDefault();
        data.images = images;
        console.log(data.images);
        router.post('/dashboard/products', data, {
            onFinish: () => {
                reset();
                console.log("success");
            },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Product" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="flex justify-end">Create New Product</div>
                <div className="p-10 border-sidebar-border/70 dark:border-sidebar-border relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border md:min-h-min">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-6">
                        <div className="grid gap-2">
                            <Label htmlFor="title">Product Name</Label>
                            <Input id="name" value={data.name} onChange={(e) => setData('name', e.target.value)} />
                            <InputError message={errors.name} className="mt-2" />
                        </div>
                    </div>
                    <div className="grid gap-6">
                        <div className="grid gap-2">
                            <Label htmlFor="price">Price</Label>
                            <Input id="price" value={data.price} onChange={(e) => setData('price', Number(e.target.value))} />
                            <InputError message={errors.price} className="mt-2" />
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <div className="flex items-center">
                            <Label htmlFor="message">Product Description</Label>
                        </div>
                        <Textarea
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            placeholder="Type your description here."
                            id="message"
                        />
                        <InputError message={errors.description} />
                    </div>
 
                    <div className="grid gap-2">
                    <h2 className="mb-3 text-lg font-semibold">Upload product Images</h2>
                        <div className="rounded border p-4">
                            <CompactFileInput multiple={true} maxSizeMB={1} onChange={setImages} />
                        </div>
                    </div>
 
                    <Button type="submit" className="mt-4 w-full" disabled={processing}>
                        {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                        Add Product
                    </Button>   
                </form>

                </div>
            </div>
        </AppLayout>
    );
}
