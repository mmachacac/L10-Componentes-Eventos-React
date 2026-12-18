from rest_framework.generics import ListCreateAPIView
from .models import Producto
from .serializers import ProductoSerializer

class ProductoListCreateView(ListCreateAPIView):
    queryset = Producto.objects.all().order_by('codigo')
    serializer_class = ProductoSerializer
