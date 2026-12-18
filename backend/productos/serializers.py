from decimal import Decimal
from rest_framework import serializers
from rest_framework.validators import UniqueValidator
from .models import Producto

class ProductoSerializer(serializers.ModelSerializer):
    codigo = serializers.IntegerField(
        min_value=1,
        validators=[
            UniqueValidator(
                queryset=Producto.objects.all(),
                message='El código del producto ya existe.'
            )
        ]
    )

    precio = serializers.DecimalField(
        max_digits=10,
        decimal_places=2,
        min_value=Decimal('0.01'),
        coerce_to_string=False
    )

    class Meta:
        model = Producto
        fields = ['codigo', 'descripcion', 'precio']