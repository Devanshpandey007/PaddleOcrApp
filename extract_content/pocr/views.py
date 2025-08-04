#Code by @Devansh pandey

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.http import JsonResponse
from paddleocr import PaddleOCR, draw_ocr
from PIL import Image
import io
import numpy as np  
import base64

class OCRApiView(APIView):
    def post(self, request):
        try:
            image_file = request.FILES.get('image')
            if not image_file:
                return Response({'error': 'No image provided'}, status=status.HTTP_400_BAD_REQUEST)

            img = np.array(Image.open(image_file).convert("RGB"))
            ocr = PaddleOCR(use_angle_cls=True, lang="en")
            result = ocr.ocr(img, cls=True)

            txts = [word[1][0] for line in result for word in line]
            boxes = [word[0] for line in result for word in line]
            scores = [word[1][1] for line in result for word in line]
            img_with_boxes = draw_ocr(img, boxes, txts, scores, font_path='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf')
            processed_image = Image.fromarray(img_with_boxes).convert("RGB")
            img_io = io.BytesIO()
            processed_image.save(img_io, format='PNG')
            img_io.seek(0)
            base64_image = base64.b64encode(img_io.getvalue()).decode()
      
            return JsonResponse({"ocr_text": txts, "processed_image": base64_image})

        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
