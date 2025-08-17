<?php

namespace App\Services;

use App\Models\User;
use App\Models\Role;

class UserService implements UserServiceInterface
{
    public function saveUserRoles(array $data)
    {
        $user = User::create([
            'full_name' => $data['full_name'],
            'email' => $data['email'],
        ]);

        $roles = Role::whereIn('name', $data['roles'])->get();
        $user->roles()->attach($roles);

        return $user;
    }
}
