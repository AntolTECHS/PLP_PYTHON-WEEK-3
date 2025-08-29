# Base class
class Device:
    def __init__(self, brand, model):
        self.brand = brand
        self.model = model

    def info(self):
        return f"{self.brand} {self.model}"


# Derived class (Inheritance from Device)
class Smartphone(Device):
    def __init__(self, brand, model, os):
        super().__init__(brand, model)   # Call parent constructor
        self.os = os

    # Method
    def call(self, number):
        print(f"📞 Calling {number} using {self.info()}...")

    # Another method
    def install_app(self, app):
        print(f"📲 Installing {app} on {self.info()} ({self.os})")


# Example usage
phone1 = Smartphone("Samsung", "Galaxy S22", "Android")
phone1.call("123-456-7890")
phone1.install_app("WhatsApp")
