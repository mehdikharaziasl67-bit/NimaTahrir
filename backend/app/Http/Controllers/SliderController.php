<?php

namespace App\Http\Controllers;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Schema;
use Illuminate\Http\Request;
use App\Models\Slider;

class SliderController extends Controller
{
    public function getSliderImages()
    {
        try {
            $sliders = Slider::where('is_active', true)->get();

            // Try to order by 'order' column if it exists
            if (Schema::hasColumn('sliders', 'order')) {
                $sliders = $sliders->sortBy('order');
            }

            $sliders = $sliders->map(function ($slider) {
                // Check if image column contains a full URL or just a path
                if (filter_var($slider->image, FILTER_VALIDATE_URL)) {
                    // Already a full URL
                    return $slider;
                } else {
                    // Convert to full URL
                    $slider->image = asset('storage/' . $slider->image);
                    return $slider;
                }
            });

            return response()->json($sliders);
        } catch (\Exception $e) {
            // Fallback to empty array if there's an error
            return response()->json([]);
        }
    }

    public function getSpecialBanners()
    {
        try {
            // Get active sliders that are marked as special banners
            // For now, we'll get all active sliders, but you could add a 'is_special' field to the table
            $banners = Slider::where('is_active', true)
                ->whereNotNull('badge') // Using badge as indicator for special banners
                ->limit(4) // Limit to 4 banners
                ->get();

            $banners = $banners->map(function ($banner) {
                // Check if image column contains a full URL or just a path
                if (filter_var($banner->image, FILTER_VALIDATE_URL)) {
                    // Already a full URL
                    return $banner;
                } else {
                    // Convert to full URL
                    $banner->image = asset('storage/' . $banner->image);
                    return $banner;
                }
            });

            return response()->json($banners);
        } catch (\Exception $e) {
            // Fallback to empty array if there's an error
            return response()->json([]);
        }
    }

    public function getLogoImages()
    {
        try {
            $files = Storage::disk('public')->files('logo');

            $images = array_map(function ($file) {
                return asset(Storage::url($file));
            }, $files);

            return response()->json($images);
        } catch (\Exception $e) {
            return response()->json([]);
        }
    }

    public function index()
    {
        try {
            $sliders = Slider::all();

            // Try to order by 'order' column if it exists
            if (Schema::hasColumn('sliders', 'order')) {
                $sliders = $sliders->sortBy('order');
            }

            $sliders = $sliders->map(function ($slider) {
                // Check if image column contains a full URL or just a path
                if (filter_var($slider->image, FILTER_VALIDATE_URL)) {
                    // Already a full URL
                    return $slider;
                } else {
                    // Convert to full URL
                    $slider->image = asset('storage/' . $slider->image);
                    return $slider;
                }
            });

            return response()->json(array_values($sliders->toArray()));
        } catch (\Exception $e) {
            // Fallback to empty array if there's an error
            return response()->json([]);
        }
    }

    // ایجاد اسلاید جدید
    public function store(Request $request)
    {
        try {
            $data = $request->validate([
                'image' => 'required|image|mimes:jpg,jpeg,png,webp|max:2048',
                'title' => 'required|string',
                'subtitle' => 'required|string',
                'link' => 'nullable|string',
                'cta_text' => 'nullable|string',
                'badge' => 'nullable|string',
                'order' => 'nullable|integer',
                'is_active' => 'boolean'
            ]);

            // ذخیره فایل در storage/app/public/slider
            $path = $request->file('image')->store('slider', 'public');

            // Prepare data for creation
            $sliderData = [
                'image' => $path,
                'title' => $data['title'],
                'subtitle' => $data['subtitle'],
                'link' => $data['link'] ?? '',
                'is_active' => $request->get('is_active', true),
            ];

            // Only add fields if they exist in the table
            if (Schema::hasColumn('sliders', 'cta_text')) {
                $sliderData['cta_text'] = $data['cta_text'] ?? null;
            }

            if (Schema::hasColumn('sliders', 'badge')) {
                $sliderData['badge'] = $data['badge'] ?? null;
            }

            if (Schema::hasColumn('sliders', 'order')) {
                $sliderData['order'] = $data['order'] ?? 0;
            }

            // ذخیره اطلاعات در دیتابیس
            $slider = Slider::create($sliderData);

            // بازگرداندن اطلاعات همراه URL کامل
            $slider->image = asset('storage/' . $slider->image);

            return response()->json($slider, 201);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Failed to create slider: ' . $e->getMessage()], 500);
        }
    }

    // ویرایش اسلاید
    public function update(Request $request, Slider $slider)
    {
        try {
            $data = $request->validate([
                'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
                'title' => 'sometimes|string',
                'subtitle' => 'sometimes|string',
                'link' => 'nullable|string',
                'cta_text' => 'nullable|string',
                'badge' => 'nullable|string',
                'order' => 'nullable|integer',
                'is_active' => 'boolean'
            ]);

            // Prepare update data
            $updateData = [];

            if (isset($data['title'])) $updateData['title'] = $data['title'];
            if (isset($data['subtitle'])) $updateData['subtitle'] = $data['subtitle'];
            if (isset($data['link'])) $updateData['link'] = $data['link'];
            if (isset($data['is_active'])) $updateData['is_active'] = $data['is_active'];

            // Only add fields if they exist in the table
            if (Schema::hasColumn('sliders', 'cta_text') && isset($data['cta_text'])) {
                $updateData['cta_text'] = $data['cta_text'];
            }

            if (Schema::hasColumn('sliders', 'badge') && isset($data['badge'])) {
                $updateData['badge'] = $data['badge'];
            }

            if (Schema::hasColumn('sliders', 'order') && isset($data['order'])) {
                $updateData['order'] = $data['order'];
            }

            // اگر عکس جدید آپلود شد
            if ($request->hasFile('image')) {
                // حذف عکس قدیمی (اختیاری)
                if ($slider->image && Storage::disk('public')->exists($slider->image)) {
                    Storage::disk('public')->delete($slider->image);
                }

                $path = $request->file('image')->store('slider', 'public');
                $updateData['image'] = $path;
            }

            $slider->update($updateData);

            // Check if image is already a full URL
            if (!filter_var($slider->image, FILTER_VALIDATE_URL)) {
                $slider->image = asset('storage/' . $slider->image);
            }

            return response()->json($slider);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Failed to update slider: ' . $e->getMessage()], 500);
        }
    }

    // حذف اسلاید
    public function destroy(Slider $slider)
    {
        try {
            // حذف فایل از storage
            if ($slider->image && Storage::disk('public')->exists($slider->image)) {
                Storage::disk('public')->delete($slider->image);
            }

            $slider->delete();

            return response()->json(null, 204);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Failed to delete slider: ' . $e->getMessage()], 500);
        }
    }
}
