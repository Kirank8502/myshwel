<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\FooterSetting;
use Illuminate\Http\Request;

class FooterSettingsController extends Controller
{
    public function show()
    {
        $settings = FooterSetting::query()->first();

        if (!$settings) {
            $settings = FooterSetting::query()->create([
                'description' => 'Elegant jewelry for the modern woman. Hand-crafted with sustainable materials.',
                'email' => 'support@shofy.com',
                'phone' => '+1 234 567 890',
                'address' => '123 Jewelry Lane, New York',
                'copyright' => '© 2026 Shofy Jewelry. All Rights Reserved.',
            ]);
        }

        return response()->json(['settings' => $settings]);
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'description' => ['required', 'string', 'min:10'],
            'email' => ['required', 'email'],
            'phone' => ['required', 'string'],
            'address' => ['required', 'string'],
            'copyright' => ['required', 'string'],
        ]);

        $settings = FooterSetting::query()->first();

        if (!$settings) {
            $settings = new FooterSetting();
        }

        $settings->fill($validated);
        $settings->save();

        return response()->json(['settings' => $settings]);
    }
}
