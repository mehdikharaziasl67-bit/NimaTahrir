<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Tymon\JWTAuth\Contracts\JWTSubject;
use Illuminate\Notifications\Notifiable;

/**
 * @method bool isSuperAdmin()
 * @method bool hasPermission(string $permission)
 * @method void addPermission(string $permission)
 * @method void removePermission(string $permission)
 * @method static \Illuminate\Database\Eloquent\Builder|User newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|User newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|User query()
 * @method bool update(array $attributes = [])
 * @method bool save(array $options = [])
 * @method void fill(array $attributes)
 * @method static User create(array $attributes = [])
 * @method static User findOrFail($id)
 * @property int $id
 * @property string|null $phone_number
 * @property string|null $full_name
 * @property string|null $email
 * @property string|null $profile_image
 * @property string|null $address
 * @property string|null $postal_code
 * @property string|null $otp
 * @property \Illuminate\Support\Carbon|null $otp_expires_at
 * @property bool $is_verified
 * @property string $role
 * @property array|null $permissions
 * @property bool $is_active
 * @property \Illuminate\Support\Carbon|null $last_login_at
 * @property string|null $login_method
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 */
class User extends Authenticatable implements JWTSubject
{
    use HasFactory;
    use Notifiable;

    /**
     * Get the identifier that will be stored in the subject claim of the JWT.
     *
     * @return mixed
     */
    public function getJWTIdentifier()
    {
        return $this->getKey();
    }

    public function favorites()
    {
        return $this->belongsToMany(Product::class, 'user_favorites')
                    ->withTimestamps();
    }

    /**
     * Return a key value array, containing any custom claims to be added to the JWT.
     *
     * @return array
     */
    public function getJWTCustomClaims()
    {
        return [];
    }

    protected $fillable = [
        'phone_number',
        'full_name',
        'email',
        'profile_image',
        'address',
        'postal_code',
        'otp',
        'otp_expires_at',
        'is_verified',
        'role',
        'permissions',
        'is_active',
        'last_login_at',
        'login_method',
    ];

    protected $casts = [
        'permissions' => 'array',
        'is_active' => 'boolean',
        'is_verified' => 'boolean',
        'last_login_at' => 'datetime',
        'otp_expires_at' => 'datetime',
    ];

    protected $hidden = [
        'otp',
        'otp_expires_at',
    ];

    // تعریف مجوزهای ممکن
    public const AVAILABLE_PERMISSIONS = [
        'manage_users' => 'مدیریت کاربران',
        'manage_products' => 'مدیریت محصولات',
        'manage_orders' => 'مدیریت سفارشات',
        'manage_categories' => 'مدیریت دسته‌بندی‌ها',
        'manage_sliders' => 'مدیریت اسلایدرها',
        'view_reports' => 'مشاهده گزارشات',
        'manage_settings' => 'مدیریت تنظیمات',
        'super_admin' => 'سوپر ادمین',
    ];

    /**
     * بررسی داشتن مجوز خاص
     */
    public function hasPermission(string $permission): bool
    {
        if ($this->role !== 'admin') {
            return false;
        }

        $userPermissions = $this->permissions ?? [];

        // سوپر ادمین همه مجوزها را دارد
        if (in_array('super_admin', $userPermissions)) {
            return true;
        }

        return in_array($permission, $userPermissions);
    }

    /**
     * بررسی سوپر ادمین بودن
     */
    public function isSuperAdmin(): bool
    {
        // اگه نقش کاربر super_admin باشه → true
        if ($this->role === 'super_admin') {
            return true;
        }

        // اگر نقش ادمین معمولی باشه ولی در لیست permissions دسترسی super_admin داشته باشه → true
        if (in_array($this->role, ['admin', 'super_admin'])
            && in_array('super_admin', $this->permissions ?? [])) {
            return true;
        }

        return false;
    }

    /**
     * اضافه کردن مجوز
     */
    public function addPermission(string $permission): void
    {
        $permissions = $this->permissions ?? [];
        if (!in_array($permission, $permissions)) {
            $permissions[] = $permission;
            $this->permissions = $permissions;
            $this->save();
        }
    }

    /**
     * حذف مجوز
     */
    public function removePermission(string $permission): void
    {
        $permissions = $this->permissions ?? [];
        $permissions = array_filter($permissions, fn($p) => $p !== $permission);
        $this->permissions = array_values($permissions);
        $this->save();
    }

    /**
     * Boot the model and attach event listeners.
     *
     * @return void
     */
    protected static function boot()
    {
        parent::boot();

        // Set email to empty string if null is being set
        static::creating(function ($user) {
            if (is_null($user->email)) {
                $user->email = '';
            }
        });

        static::updating(function ($user) {
            if (is_null($user->email)) {
                $user->email = '';
            }
        });

        // Additional protection for saving
        static::saving(function ($user) {
            if (is_null($user->email)) {
                $user->email = '';
            }
        });
    }
}
