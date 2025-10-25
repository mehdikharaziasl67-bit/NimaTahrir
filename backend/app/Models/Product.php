<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @method static \Illuminate\Database\Eloquent\Builder|Product latest(string $column = null)
 * @method static \Illuminate\Database\Eloquent\Builder|Product orderBy(string $column, string $direction = 'asc')
 * @method static \Illuminate\Database\Eloquent\Builder|Product where(string $column, $operator = null, $value = null)
 * @method static \Illuminate\Database\Eloquent\Builder|Product with(string|array $relations)
 * @method static \Illuminate\Database\Eloquent\Builder|Product count()
 * @method static Product create(array $attributes = [])
 * @method static Product findOrFail($id)
 * @property int $id
 * @property int $category_id
 * @property string $title
 * @property string $slug
 * @property string|null $sku
 * @property string|null $description
 * @property string|null $short_description
 * @property string|null $image
 * @property array|null $gallery
 * @property float $price
 * @property float|null $discount_price
 * @property int $stock
 * @property float|null $weight
 * @property string|null $dimensions
 * @property string|null $brand
 * @property array|null $tags
 * @property string $status
 * @property bool $is_active
 * @property bool $is_featured
 * @property string|null $meta_title
 * @property string|null $meta_description
 * @property string|null $meta_keywords
 * @property \Illuminate\Support\Carbon $timeinput
 * @property \Illuminate\Support\Carbon|null $timeupdate
 */

class Product extends Model
{
    use HasFactory;

    /**
     * تعیین timestamp های سفارشی
     */
    const CREATED_AT = 'timeinput';
    const UPDATED_AT = 'timeupdate';

    /**
     * فعال کردن timestamps
     */
    public $timestamps = true;

    protected $fillable = [
        'category_id',          // دسته‌بندی اصلی
        'title',                // عنوان محصول
        'slug',                 // اسلاگ برای URL
        'sku',                  // کد محصول (Stock Keeping Unit)
        'description',          // توضیحات کامل
        'short_description',    // توضیح کوتاه
        'image',                // تصویر اصلی
        'gallery',              // گالری تصاویر (JSON)
        'price',                // قیمت
        'discount_price',       // قیمت تخفیفی
        'stock',                // موجودی انبار
        'weight',               // وزن
        'dimensions',           // ابعاد (JSON یا رشته)
        'brand',                // برند
        'tags',                 // تگ‌ها (کامای جدا یا JSON)
        'status',               // وضعیت فعال یا غیرفعال
        'is_active',            // وضعیت فعال یا غیرفعال (boolean)
        'is_featured',          // محصول ویژه
        'meta_title',           // عنوان SEO
        'meta_description',     // توضیحات SEO
        'meta_keywords',        // کلیدواژه‌های SEO
    ];

    /**
     * Accessor برای image_url
     * تبدیل فیلد image به URL کامل
     */
    public function getImageUrlAttribute()
    {
        if ($this->image) {
            // اگر URL کامل است، همان را برگردان
            if (filter_var($this->image, FILTER_VALIDATE_URL)) {
                return $this->image;
            }
            // در غیر این صورت، URL کامل بساز
            return asset('storage/' . $this->image);
        }
        return null;
    }

    /**
     * Cast attributes
     */
    protected $casts = [
        'gallery' => 'array',
        'tags' => 'array',
        'is_active' => 'boolean',
        'is_featured' => 'boolean',
        'price' => 'decimal:2',
        'discount_price' => 'decimal:2',
        'weight' => 'decimal:2',
    ];

    public function favoritedBy()
    {
        return $this->belongsToMany(User::class, 'user_favorites')
                    ->withTimestamps();
    }
    /**
     * رابطه با دسته‌بندی
     */
    public function category()
    {
        return $this->belongsTo(Category::class);
    }
}
