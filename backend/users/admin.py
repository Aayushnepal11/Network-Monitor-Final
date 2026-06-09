from django.contrib import admin
from .models import User
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin

class UserAdmin(BaseUserAdmin):
    list_display = ["email", "firstName", "lastName", "phone", "is_admin"]
    list_filter = ["is_admin"]
    fieldsets = [
        ("Credential info", {"fields": ["email", "password"]}),
        ("Personal info", {"fields": ["firstName", "lastName", "phone"]}),
        ("Permissions", {"fields": ["is_admin"]}),
    ]
    
    add_fieldsets = [
        (
            None,
            {
                "classes": ["wide"],
                "fields": ["firstName", "lastName", "phone", "email",  "password1", "password2"],
            },
        ),
    ]
    search_fields = ["email", "phone", "firstName", "lastName"]
    ordering = ["email"]
    filter_horizontal = []



admin.site.register(User, UserAdmin)
