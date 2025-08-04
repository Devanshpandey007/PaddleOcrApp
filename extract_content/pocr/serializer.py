# from rest_framework import serializers
# from .models import ProcessImage

# class ExtractContentSerializer(serializers.ModelSerializer):  
#     image = serializers.ImageField()  

#     class Meta:
#         model = ProcessImage
#         fields = ('image',)  

#     def validate_image(self, image):
#         """Ensure the uploaded file is a valid image or PDF."""
#         if not image:
#             raise serializers.ValidationError("File is required.")

#         allowed_types = ['image/jpeg', 'image/png', 'application/pdf']
#         if image.content_type not in allowed_types:
#             raise serializers.ValidationError("Unsupported file type. Upload a JPG, PNG, or PDF.")
        
#         return image

#     def create(self, validated_data):  
#         print("Validated Data:", validated_data)  
#         return ProcessImage.objects.create(file =validated_data['image'])
